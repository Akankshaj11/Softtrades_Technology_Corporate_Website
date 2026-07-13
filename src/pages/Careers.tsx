import { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { X } from "lucide-react";
import SiteShell from "@/components/SiteShell";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

type Job = {
  _id: string;
  title: string;
  description: string;
  experienceLevels: string[];
  locations: string[];
  workMode: string;
  jobType: string;
  rolesAndResponsibilities: string;
  skills: string[];
  openings: number;
  applicationDeadline?: string | null;
  isActive: boolean;
  createdAt?: string;
};

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");
const apiUrl = (path: string) => `${API_BASE_URL}${path}`;
const CAREERS_EMAIL = import.meta.env.VITE_CAREERS_EMAIL ?? "hello@softtradestech.com";

const splitLines = (value: string) =>
  value
    .split(/\r?\n/)
    .map((item) => item.trim())
    .filter(Boolean);

const formatDate = (value?: string | null) => {
  if (!value) return "Open until filled";

  const parsed = new Date(value);
  if (Number.isNaN(parsed.getTime())) return value;

  // Force day-first format like: 12 june, 2026
  const formatted = parsed.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
  return formatted.replace(/ (\d{4})$/, ", $1").toLowerCase();
};

const Tag = ({ children }: { children: React.ReactNode }) => (
  <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-muted/60 px-3 py-1 text-xs font-medium text-foreground">{children}</span>
);

const Careers = () => {
  const { ref, isVisible } = useScrollAnimation();
  const SKILL_PREVIEW_COUNT = 4;
  const [jobs, setJobs] = useState<Job[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [experienceFilter, setExperienceFilter] = useState("All");
  const [modeFilter, setModeFilter] = useState("All");
  const [selectedJob, setSelectedJob] = useState<Job | null>(null);
  const [expandedSkills, setExpandedSkills] = useState<Record<string, boolean>>({});
  const previousActiveRef = useRef<HTMLElement | null>(null);
  const scrollYRef = useRef(0);

  useEffect(() => {
    const controller = new AbortController();

    setLoading(true);
    setError("");

    fetch(apiUrl("/api/jobs"), { signal: controller.signal })
      .then(async (response) => {
        const payload = await response.json().catch(() => ({}));

        if (!response.ok) {
          throw new Error(payload.error || "Failed to load jobs");
        }

        setJobs(Array.isArray(payload.jobs) ? payload.jobs : []);
      })
      .catch((loadError) => {
        if ((loadError as { name?: string }).name !== "AbortError") {
          setError(loadError instanceof Error ? loadError.message : "Failed to load jobs");
        }
      })
      .finally(() => setLoading(false));

    return () => controller.abort();
  }, []);

  useEffect(() => {
    if (selectedJob) {
      scrollYRef.current = window.scrollY || 0;
      document.body.style.position = "fixed";
      document.body.style.top = `-${scrollYRef.current}px`;
      document.body.style.left = "0";
      document.body.style.right = "0";
      document.body.style.width = "100%";
      return;
    }

    document.body.style.position = "";
    document.body.style.top = "";
    document.body.style.left = "";
    document.body.style.right = "";
    document.body.style.width = "";
    window.scrollTo(0, scrollYRef.current);

    try {
      previousActiveRef.current?.focus({ preventScroll: true });
    } catch {
      previousActiveRef.current?.focus();
    }

    previousActiveRef.current = null;
  }, [selectedJob]);

  const filteredJobs = useMemo(() => {
    const q = query.trim().toLowerCase();

    return jobs.filter((job) => {
      const searchableText = [
        job.title,
        job.description,
        job.rolesAndResponsibilities,
        job.skills.join(" "),
        job.locations.join(" "),
        job.experienceLevels.join(" "),
        job.workMode,
        job.jobType,
      ]
        .join(" ")
        .toLowerCase();

      const matchesQuery = !q || searchableText.includes(q);
      const matchesExperience = experienceFilter === "All" || job.experienceLevels.includes(experienceFilter);
      const matchesMode = modeFilter === "All" || job.workMode === modeFilter;

      return matchesQuery && matchesExperience && matchesMode;
    });
  }, [experienceFilter, jobs, modeFilter, query]);

  return (
    <SiteShell>
      <section className="px-4 pt-12 pb-12">
        <div className="mx-auto max-w-7xl">
          <div ref={ref} className={`mx-auto max-w-7xl py-12 opacity-0 ${isVisible ? "animate-fade-up" : ""}`}>
            <div className="mb-6 space-y-3">
              <h1 className="text-3xl font-black tracking-tight text-foreground mt-10 md:text-4xl">Careers With Us</h1>
              <p className="max-w-3xl text-lg text-muted-foreground">
                Join a team that builds practical software for real businesses. We keep the process simple: publish a role, mark it active, and let the right people find it on the careers page.
              </p>
            </div>

            <div className="mb-6 flex flex-col items-start gap-3 lg:flex-row lg:items-center">
              <div className="w-full lg:max-w-md">
                <input
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder="Search title, skill, location, or keyword"
                  className="w-full rounded-lg border border-border/60 bg-background px-4 py-3 text-sm shadow-sm"
                />
              </div>

              <select
                value={experienceFilter}
                onChange={(event) => setExperienceFilter(event.target.value)}
                className="rounded-lg border border-border/60 bg-background px-3 py-2 text-sm"
              >
                <option value="All">All experience levels</option>
                <option value="Fresher">Fresher</option>
                <option value="Experienced">Experienced</option>
              </select>

              <select
                value={modeFilter}
                onChange={(event) => setModeFilter(event.target.value)}
                className="rounded-lg border border-border/60 bg-background px-3 py-2 text-sm"
              >
                <option value="All">All work modes</option>
                <option value="Remote">Remote</option>
                <option value="Hybrid">Hybrid</option>
                <option value="Onsite">Onsite</option>
              </select>
            </div>

            {loading ? (
              <div className="rounded-2xl border border-border/60 bg-card p-8 text-sm text-muted-foreground shadow-sm">
                Loading active jobs...
              </div>
            ) : error ? (
              <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-8 text-sm text-red-700">
                {error}
              </div>
            ) : filteredJobs.length === 0 ? (
              <div className="rounded-2xl border border-border/60 bg-card p-8 text-sm text-muted-foreground shadow-sm">
                No active jobs match your filters.
              </div>
            ) : (
              <div id="openings" className="grid gap-6 md:grid-cols-2">
                {filteredJobs.map((job) => (
                  <article
                    key={job._id}
                    className="relative flex h-full cursor-pointer flex-col rounded-2xl border border-border/60 bg-card p-6 shadow-sm transition-shadow hover:shadow-lg"
                    onMouseDown={(event) => event.preventDefault()}
                    onClick={(event) => {
                      event.preventDefault();
                      previousActiveRef.current = document.activeElement as HTMLElement | null;
                      setSelectedJob(job);
                    }}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === " ") {
                        event.preventDefault();
                        previousActiveRef.current = document.activeElement as HTMLElement | null;
                        setSelectedJob(job);
                      }
                    }}
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div className="space-y-3">
                        <div>
                          <h3 className="text-lg font-bold">{job.title}</h3>
                          <p className="mt-2 text-sm text-muted-foreground">{job.description}</p>
                        </div>

                        <div className="flex items-center gap-2 overflow-x-auto whitespace-nowrap pr-16">
                          {job.experienceLevels.map((item) => (
                            <Tag key={item}>{item}</Tag>
                          ))}
                          {job.workMode ? <Tag>{job.workMode}</Tag> : null}
                          {((job.workMode || "").toLowerCase() === "onsite" || (job.workMode || "").toLowerCase() === "hybrid") &&
                            job.locations.map((location) => <Tag key={location}>{location}</Tag>)}
                        </div>
                      </div>

                      <div className="absolute right-4 top-4">
                        <Tag>{job.isActive ? "Active" : "Inactive"}</Tag>
                      </div>
                    </div>

                    <div className="mt-4">
                      <h4 className="mb-2 text-xs font-semibold uppercase tracking-[0.12em] text-muted-foreground">Key Skills</h4>
                      <div className="flex flex-wrap gap-2">
                        {(expandedSkills[job._id] ? job.skills : job.skills.slice(0, SKILL_PREVIEW_COUNT)).map((skill) => (
                          <Tag key={skill}>{skill}</Tag>
                        ))}
                        {job.skills.length > SKILL_PREVIEW_COUNT && (
                          <button
                            type="button"
                            className="rounded-full border border-border/60 px-3 py-1 text-xs font-medium text-foreground hover:bg-muted/40"
                            onClick={(event) => {
                              event.stopPropagation();
                              setExpandedSkills((current) => ({ ...current, [job._id]: !current[job._id] }));
                            }}
                          >
                            {expandedSkills[job._id] ? "show less" : "...more"}
                          </button>
                        )}
                      </div>
                    </div>

                    <div className="mt-auto flex justify-end pt-4">
                      <a
                        href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CAREERS_EMAIL}&su=${encodeURIComponent(
                          `Application: ${job.title}`,
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center rounded-md bg-primary px-3 py-2 text-sm font-semibold text-white hover:opacity-95"
                        onClick={(e) => e.stopPropagation()}
                      >
                        Apply
                      </a>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        </div>

        {selectedJob &&
          createPortal(
            <div className="fixed inset-0 bg-black/60 p-4" style={{ zIndex: 9998 }}>
              <div
                className="fixed max-h-[90vh] w-full max-w-4xl overflow-auto rounded-2xl bg-background p-6"
                style={{ top: "55%", left: "50%", transform: "translate(-50%, -50%)", zIndex: 9999 }}
              >
                <div className="mb-4 flex items-start justify-between gap-4">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedJob.title}</h2>
                    <div className="mt-2 flex flex-wrap items-center gap-2">
                      {selectedJob.experienceLevels.map((item) => (
                        <Tag key={item}>{item}</Tag>
                      ))}
                      {selectedJob.locations.map((location) => (
                        <Tag key={location}>{location}</Tag>
                      ))}
                      <Tag>{selectedJob.workMode}</Tag>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedJob(null)}
                    className="rounded-full border border-border/60 bg-muted/40 p-2 transition-colors hover:bg-muted"
                    aria-label="Close job details"
                  >
                    <X className="h-5 w-5" />
                  </button>
                </div>

                <div className="mb-4 text-sm text-muted-foreground">{selectedJob.description}</div>

                <div className="mb-4">
                  <h4 className="mb-2 font-semibold">Roles & Responsibilities</h4>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    {splitLines(selectedJob.rolesAndResponsibilities).map((line) => (
                      <div key={line} className="flex gap-2">
                        <span className="mt-1 h-2 w-2 rounded-full bg-primary" />
                        <span>{line}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mb-4">
                  <h4 className="mb-2 font-semibold">Key Skills / Requirements</h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedJob.skills.map((skill) => (
                      <Tag key={skill}>{skill}</Tag>
                    ))}
                  </div>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2">
                  <Tag>{selectedJob.openings} opening{selectedJob.openings > 1 ? "s" : ""}</Tag>
                  <Tag>{formatDate(selectedJob.applicationDeadline || selectedJob.createdAt)}</Tag>
                  <Tag>{selectedJob.isActive ? "Active" : "Inactive"}</Tag>
                </div>
                <div className="mt-6 flex justify-end">
                  <a
                    href={`https://mail.google.com/mail/?view=cm&fs=1&to=${CAREERS_EMAIL}&su=${encodeURIComponent(
                      `Application: ${selectedJob.title}`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center rounded-md bg-primary px-4 py-2 text-sm font-semibold text-white hover:opacity-95"
                  >
                    Apply
                  </a>
                </div>
              </div>
            </div>,
            document.body,
          )}
      </section>
    </SiteShell>
  );
};

export default Careers;

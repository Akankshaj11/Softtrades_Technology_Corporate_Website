import { useState } from "react";
import SiteShell from "@/components/SiteShell";

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL ?? "").replace(/\/$/, "");

const apiUrl = (path: string) => `${API_BASE_URL}${path}`;
const splitTags = (value: string) =>
  value
    .split(/[\n,]/)
    .map((item) => item.trim())
    .filter(Boolean);

type JobFormState = {
  title: string;
  description: string;
  experienceLevels: string;
  locations: string;
  workMode: "Remote" | "Hybrid" | "Onsite";
  jobType: "Internship" | "Full-time" | "Part-time";
  rolesAndResponsibilities: string;
  skills: string;
  openings: string;
  applicationDeadline: string;
  isActive: boolean;
};

const initialFormState: JobFormState = {
  title: "",
  description: "",
  experienceLevels: "Fresher",
  locations: "Bangalore",
  workMode: "Remote",
  jobType: "Full-time",
  rolesAndResponsibilities: "",
  skills: "React, TypeScript, Tailwind CSS",
  openings: "1",
  applicationDeadline: "",
  isActive: true,
};

const FieldLabel = ({ children }: { children: React.ReactNode }) => (
  <label className="text-sm font-medium text-foreground">{children}</label>
);

const AddJob = () => {
  const [adminKey, setAdminKey] = useState("");
  const [form, setForm] = useState<JobFormState>(initialFormState);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>,
  ) => {
    const { name, value, type } = event.target;

    setForm((current) => ({
      ...current,
      [name]: type === "checkbox" ? (event.target as HTMLInputElement).checked : value,
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoading(true);
    setError("");
    setMessage("");

    try {
      const response = await fetch(apiUrl("/api/jobs"), {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ADMIN_SECRET: adminKey,
        },
        body: JSON.stringify({
          title: form.title,
          description: form.description,
          experienceLevels: splitTags(form.experienceLevels),
          locations: splitTags(form.locations),
          workMode: form.workMode,
          jobType: form.jobType,
          rolesAndResponsibilities: form.rolesAndResponsibilities,
          skills: splitTags(form.skills),
          openings: Number(form.openings),
          applicationDeadline: form.applicationDeadline || null,
          isActive: form.isActive,
        }),
      });

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(result.error || "Failed to create job");
      }

      setForm(initialFormState);
      setMessage("Job saved successfully and is now available to the careers page.");
    } catch (submitError) {
      setError(submitError instanceof Error ? submitError.message : "Unable to create the job");
    } finally {
      setLoading(false);
    }
  };

  return (
    <SiteShell>
      <section className="px-4 py-16">
        <div className="mx-auto max-w-5xl">
          <div className="mb-8 space-y-3">
            <p className="text-sm font-bold uppercase tracking-[0.24em] text-primary">Protected Job Entry</p>
            <h1 className="text-3xl font-black tracking-tight text-foreground md:text-4xl">Add a new role</h1>
            <p className="max-w-3xl text-sm text-muted-foreground">
              This page is intentionally lightweight. Enter the secret key, fill in the role details, and the job is stored in MongoDB for the public careers page.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6 rounded-[2rem] border border-border/60 bg-card p-6 shadow-sm md:p-8">
            {message ? <p className="rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-700">{message}</p> : null}
            {error ? <p className="rounded-xl border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-700">{error}</p> : null}

            <div className="grid gap-6 md:grid-cols-2">
              <div className="space-y-2 md:col-span-2">
                <FieldLabel>Admin key</FieldLabel>
                <input
                  value={adminKey}
                  onChange={(event) => setAdminKey(event.target.value)}
                  type="password"
                  placeholder="Enter x-admin-key value"
                  className="w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  required
                />
              </div>

              <div className="space-y-2">
                <FieldLabel>Title</FieldLabel>
                <input
                  name="title"
                  value={form.title}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Senior Frontend Engineer"
                  required
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <FieldLabel>Description</FieldLabel>
                <textarea
                  name="description"
                  value={form.description}
                  onChange={handleChange}
                  className="min-h-28 w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Short summary of the role and what the candidate will do"
                  required
                />
              </div>

              <div className="space-y-2">
                <FieldLabel>Experience levels</FieldLabel>
                <input
                  name="experienceLevels"
                  value={form.experienceLevels}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Fresher, Experienced"
                  required
                />
                <p className="text-xs text-muted-foreground">Comma or newline separated tags.</p>
              </div>

              <div className="space-y-2">
                <FieldLabel>Locations</FieldLabel>
                <input
                  name="locations"
                  value={form.locations}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="Bangalore, Pune, Remote"
                  required
                />
                <p className="text-xs text-muted-foreground">Use tags so the careers page can filter multiple locations.
                </p>
              </div>

              <div className="space-y-2">
                <FieldLabel>Work mode</FieldLabel>
                <select
                  name="workMode"
                  value={form.workMode}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                >
                  <option value="Remote">Remote</option>
                  <option value="Hybrid">Hybrid</option>
                  <option value="Onsite">Onsite</option>
                </select>
              </div>

              <div className="space-y-2">
                <FieldLabel>Job type</FieldLabel>
                <select
                  name="jobType"
                  value={form.jobType}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                >
                  <option value="Internship">Internship</option>
                  <option value="Full-time">Full-time</option>
                  <option value="Part-time">Part-time</option>
                </select>
              </div>

              <div className="space-y-2 md:col-span-2">
                <FieldLabel>Roles and responsibilities</FieldLabel>
                <textarea
                  name="rolesAndResponsibilities"
                  value={form.rolesAndResponsibilities}
                  onChange={handleChange}
                  className="min-h-32 w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="One item per line or a detailed paragraph"
                  required
                />
              </div>

              <div className="space-y-2 md:col-span-2">
                <FieldLabel>Key skills / requirements</FieldLabel>
                <textarea
                  name="skills"
                  value={form.skills}
                  onChange={handleChange}
                  className="min-h-28 w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  placeholder="React, TypeScript, MongoDB"
                  required
                />
                <p className="text-xs text-muted-foreground">Store these as tags for filtering.</p>
              </div>

              <div className="space-y-2">
                <FieldLabel>Number of openings</FieldLabel>
                <input
                  name="openings"
                  type="number"
                  min="1"
                  value={form.openings}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                  required
                />
              </div>

              <div className="space-y-2">
                <FieldLabel>Application deadline</FieldLabel>
                <input
                  name="applicationDeadline"
                  type="date"
                  value={form.applicationDeadline}
                  onChange={handleChange}
                  className="w-full rounded-xl border border-border/60 bg-background px-4 py-3 text-sm outline-none transition-colors focus:border-primary"
                />
              </div>

              <label className="flex items-center gap-3 md:col-span-2">
                <input
                  name="isActive"
                  type="checkbox"
                  checked={form.isActive}
                  onChange={handleChange}
                  className="h-4 w-4 rounded border-border/60"
                />
                <span className="text-sm text-muted-foreground">Publish this job on the careers page</span>
              </label>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="inline-flex items-center justify-center rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? "Saving..." : "Save job"}
            </button>
          </form>
        </div>
      </section>
    </SiteShell>
  );
};

export default AddJob;

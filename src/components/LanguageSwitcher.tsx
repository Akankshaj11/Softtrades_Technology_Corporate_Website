import { useLanguage } from "@/i18n/LanguageContext";
import type { Language } from "@/i18n/translations";

const langs: { code: Language; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "hi", label: "हिंदी" },
  { code: "mr", label: "मराठी" },
];

const LanguageSwitcher = ({ scrolled }: { scrolled: boolean }) => {
  const { lang, setLang } = useLanguage();

  return (
    <div className="flex items-center gap-1 text-sm font-medium">
      {langs.map((l, i) => (
        <span key={l.code} className="flex items-center">
          <button
            onClick={() => setLang(l.code)}
            className={`px-1.5 py-0.5 rounded transition-colors ${
              lang === l.code
                ? "text-primary font-bold"
                : scrolled
                ? "text-muted-foreground hover:text-foreground"
                : "text-primary-foreground/60 hover:text-primary-foreground"
            }`}
          >
            {l.label}
          </button>
          {i < langs.length - 1 && (
            <span className={scrolled ? "text-muted-foreground/40" : "text-primary-foreground/30"}>|</span>
          )}
        </span>
      ))}
    </div>
  );
};

export default LanguageSwitcher;

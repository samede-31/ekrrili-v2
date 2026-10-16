import { useI18n } from "../i18n/I18nContext";
import type { Language } from "../i18n/translations";

export function LanguageToggle({ className = "" }: { className?: string }) {
  const { lang, setLang } = useI18n();

  const toggle = () => {
    const next: Language = lang === "ar" ? "fr" : "ar";
    setLang(next);
  };

  return (
    <button
      onClick={toggle}
      className={`flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-sm font-medium text-ink-300 transition-colors duration-200 hover:bg-surface-elevated hover:text-ink-50 ${className}`}
      aria-label="Toggle language"
    >
      <svg
        className="h-4 w-4"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
      >
        <circle cx="12" cy="12" r="9" />
        <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
      </svg>
      {lang === "ar" ? "FR" : "ع"}
    </button>
  );
}

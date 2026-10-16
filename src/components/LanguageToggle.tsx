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
      className={`btn-ghost text-sm font-medium ${className}`}
      aria-label="Toggle language"
    >
      {lang === "ar" ? "FR" : "ع"}
    </button>
  );
}

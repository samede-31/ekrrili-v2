import { useI18n } from "../i18n/I18nContext";
import { Link } from "react-router-dom";

export function Logo({ className = "" }: { className?: string }) {
  const { t, lang } = useI18n();

  return (
    <Link
      to="/"
      className={`flex items-center gap-2.5 ${className}`}
      aria-label={t("app.name")}
    >
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500 text-surface-base font-bold text-lg shadow-glow-sm transition-transform duration-200 hover:scale-105">
        ا
      </span>
      <span className="text-xl font-bold text-ink-50 tracking-tight">
        {lang === "ar" ? t("app.name") : "Ekrrili"}
      </span>
    </Link>
  );
}

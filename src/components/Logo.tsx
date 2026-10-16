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
      <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-600 text-white font-bold text-lg shadow-sm">
        ا
      </span>
      <span className="text-xl font-bold text-neutral-900 tracking-tight">
        {lang === "ar" ? t("app.name") : "Ekrrili"}
      </span>
    </Link>
  );
}

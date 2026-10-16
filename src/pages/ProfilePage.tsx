import { useI18n } from "../i18n/I18nContext";
import { Link } from "react-router-dom";

export function ProfilePage() {
  const { t } = useI18n();

  return (
    <div className="container-app section-padding animate-fade-in">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-2xl sm:text-3xl font-bold text-neutral-900 mb-6">
          {t("profile.title")}
        </h1>

        <div className="card p-8 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-neutral-100 mb-4">
            <svg
              className="h-10 w-10 text-neutral-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={1.5}
                d="M15.75 6a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0zM4.501 20.118a7.5 7.5 0 0114.998 0A17.933 17.933 0 0112 21.75c-2.676 0-5.216-.584-7.499-1.632z"
              />
            </svg>
          </div>
          <h2 className="text-lg font-semibold text-neutral-900 mb-1">
            {t("profile.guest")}
          </h2>
          <p className="text-sm text-neutral-500 mb-6">
            {t("profile.guest.desc")}
          </p>
          <Link to="/login" className="btn-primary">
            {t("nav.login")}
          </Link>
        </div>

        {/* Stats placeholders */}
        <div className="grid grid-cols-3 gap-4 mt-6">
          {[
            { labelKey: "profile.stats.listings" as const, value: "0" },
            { labelKey: "profile.stats.bookings" as const, value: "0" },
            { labelKey: "profile.stats.favorites" as const, value: "0" },
          ].map((stat) => (
            <div key={stat.labelKey} className="card p-4 text-center">
              <div className="text-2xl font-bold text-neutral-900">
                {stat.value}
              </div>
              <div className="text-xs text-neutral-500 mt-1">
                {t(stat.labelKey)}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-xl bg-neutral-50 border border-neutral-200 px-4 py-3">
          <p className="text-xs text-neutral-500 text-center">
            {t("profile.note")}
          </p>
        </div>
      </div>
    </div>
  );
}

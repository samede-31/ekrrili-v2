import { useI18n } from "../i18n/I18nContext";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icons";
import type { TranslationKey } from "../i18n/translations";

export function ProfilePage() {
  const { t } = useI18n();

  const stats: { labelKey: TranslationKey; iconName: "tag" | "calendar" | "heart" }[] = [
    { labelKey: "profile.stats.listings", iconName: "tag" },
    { labelKey: "profile.stats.bookings", iconName: "calendar" },
    { labelKey: "profile.stats.favorites", iconName: "heart" },
  ];

  return (
    <div className="container-app section-padding animate-fade-in">
      <div className="mx-auto max-w-2xl">
        <h1 className="text-xl sm:text-2xl font-bold text-ink-50 mb-6">
          {t("profile.title")}
        </h1>

        {/* Guest state card */}
        <div className="card p-8 sm:p-10 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-surface-elevated mb-5 ring-1 ring-ink-800">
            <Icon name="user" size={36} className="text-ink-600" />
          </div>
          <h2 className="text-lg font-semibold text-ink-50 mb-1.5">
            {t("profile.guest")}
          </h2>
          <p className="text-sm text-ink-400 mb-6 max-w-sm mx-auto">
            {t("profile.guest.desc")}
          </p>
          <Link to="/login" className="btn-primary">
            {t("nav.login")}
          </Link>
        </div>

        {/* Stats placeholders */}
        <div className="grid grid-cols-3 gap-3 sm:gap-4 mt-5">
          {stats.map((stat) => (
            <div key={stat.labelKey} className="card p-4 text-center">
              <div className="mx-auto flex h-10 w-10 items-center justify-center rounded-xl bg-primary-500/10 text-primary-400 mb-2">
                <Icon name={stat.iconName} size={20} />
              </div>
              <div className="text-2xl font-bold text-ink-50">0</div>
              <div className="text-xs text-ink-400 mt-1">
                {t(stat.labelKey)}
              </div>
            </div>
          ))}
        </div>

        {/* Notice */}
        <div className="mt-5 flex items-start gap-2.5 rounded-xl bg-surface-elevated border border-ink-800 px-4 py-3">
          <Icon name="shield" size={18} className="text-ink-500 shrink-0 mt-0.5" />
          <p className="text-xs text-ink-400 leading-relaxed">
            {t("profile.note")}
          </p>
        </div>
      </div>
    </div>
  );
}

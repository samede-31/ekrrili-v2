import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext";
import { Icon } from "./Icons";
import type { IconName } from "./Icons";
import type { Language } from "../i18n/translations";
import type { TranslationKey } from "../i18n/translations";

export interface DemoListing {
  title: { ar: string; fr: string };
  categoryKey: TranslationKey;
  iconName: IconName;
  pricePerDay: number;
  location: { ar: string; fr: string };
  wilaya: { ar: string; fr: string };
}

export function ListingCard({ listing }: { listing: DemoListing }) {
  const { t, lang } = useI18n();

  return (
    <Link to="/browse" className="card card-hover group block overflow-hidden">
      {/* Image placeholder area */}
      <div className="relative aspect-[4/3] bg-surface-elevated overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <Icon
            name={listing.iconName}
            size={48}
            className="text-ink-700 transition-colors duration-300 group-hover:text-primary-500/50"
          />
        </div>
        <div className="absolute top-3 start-3">
          <span className="badge-demo">{t("home.featured.demoBadge")}</span>
        </div>
        <button
          className="absolute top-3 end-3 flex h-8 w-8 items-center justify-center rounded-full bg-surface-base/60 backdrop-blur-sm text-ink-300 transition-colors hover:text-primary-400"
          onClick={(e) => e.preventDefault()}
          aria-label="Add to favorites"
        >
          <Icon name="heart" size={16} />
        </button>
      </div>

      {/* Content */}
      <div className="p-4">
        <div className="flex items-start justify-between gap-2 mb-1">
          <span className="text-xs text-ink-400">
            {t(listing.categoryKey as never)}
          </span>
          <span className="text-xs text-ink-500 flex items-center gap-1">
            <Icon name="map-pin" size={12} />
            {listing.location[lang as Language]}
          </span>
        </div>
        <h3 className="text-sm font-semibold text-ink-50 leading-snug mb-3 line-clamp-2">
          {listing.title[lang as Language]}
        </h3>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-primary-400">
            <span className="text-base font-bold">
              {listing.pricePerDay.toLocaleString()} {t("home.featured.perDay")}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}

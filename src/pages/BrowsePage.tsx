import { useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { categories } from "../data/categories";
import { demoListings } from "../data/demoListings";
import { ListingCard } from "../components/ListingCard";
import { Icon } from "../components/Icons";

export function BrowsePage() {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredListings = demoListings.filter((listing) => {
    if (selectedCategory !== "all" && listing.categoryKey !== selectedCategory) {
      return false;
    }
    return true;
  });

  return (
    <div className="container-app section-padding animate-fade-in">
      <h1 className="text-xl sm:text-2xl font-bold text-ink-50 mb-6">
        {t("browse.title")}
      </h1>

      {/* Search & Filter Bar */}
      <div className="card p-4 mb-6">
        <div className="flex flex-col sm:flex-row gap-3">
          <div className="relative flex-1">
            <Icon
              name="search"
              size={18}
              className="absolute top-1/2 -translate-y-1/2 start-4 text-ink-400 pointer-events-none"
            />
            <input
              type="text"
              className="input ps-11"
              placeholder={t("browse.search.placeholder")}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
          <div className="relative sm:w-52">
            <select
              className="input-select ps-4 pe-10"
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
            >
              <option value="all">{t("browse.filter.all")}</option>
              {categories.map((cat) => (
                <option key={cat.key} value={cat.key}>
                  {t(cat.key as never)}
                </option>
              ))}
            </select>
            <Icon
              name="chevron-right"
              size={16}
              className="absolute top-1/2 -translate-y-1/2 end-4 text-ink-400 pointer-events-none rotate-90"
            />
          </div>
        </div>
      </div>

      {/* Results header */}
      <div className="flex items-center justify-between mb-4">
        <p className="text-sm text-ink-400">
          {t("browse.results.count", { count: filteredListings.length })}
        </p>
        <span className="badge-demo">{t("browse.demo.notice")}</span>
      </div>

      {/* Results grid */}
      {filteredListings.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
          {filteredListings.map((listing, i) => (
            <ListingCard key={i} listing={listing} />
          ))}
        </div>
      ) : (
        <div className="card p-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-surface-elevated mb-4">
            <Icon name="inbox" size={28} className="text-ink-600" />
          </div>
          <p className="text-ink-400">{t("browse.results.empty")}</p>
        </div>
      )}
    </div>
  );
}

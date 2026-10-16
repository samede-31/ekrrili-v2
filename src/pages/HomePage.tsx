import { useState } from "react";
import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext";
import { categories } from "../data/categories";
import { demoListings } from "../data/demoListings";
import { ListingCard } from "../components/ListingCard";
import { Icon } from "../components/Icons";
import type { TranslationKey } from "../i18n/translations";

export function HomePage() {
  const { t } = useI18n();
  const [searchQuery, setSearchQuery] = useState("");

  const howItWorksSteps: {
    num: string;
    iconName: "search" | "chat" | "check";
    titleKey: TranslationKey;
    descKey: TranslationKey;
  }[] = [
    {
      num: "1",
      iconName: "search",
      titleKey: "home.howItWorks.step1.title",
      descKey: "home.howItWorks.step1.desc",
    },
    {
      num: "2",
      iconName: "chat",
      titleKey: "home.howItWorks.step2.title",
      descKey: "home.howItWorks.step2.desc",
    },
    {
      num: "3",
      iconName: "check",
      titleKey: "home.howItWorks.step3.title",
      descKey: "home.howItWorks.step3.desc",
    },
  ];

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0 bg-grid-pattern opacity-100" />
        <div className="absolute inset-0 bg-radial-fade" />
        <div className="container-app relative pt-16 pb-12 sm:pt-20 sm:pb-16 lg:pt-24 lg:pb-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="badge-primary mb-6 animate-slide-up">
              <Icon name="shield" size={14} className="me-1.5" />
              {t("app.description")}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-ink-50 leading-tight text-balance animate-slide-up">
              {t("home.hero.title")}
            </h1>
            <p className="mt-5 text-base sm:text-lg text-ink-300 leading-relaxed max-w-2xl mx-auto animate-slide-up">
              {t("home.hero.subtitle")}
            </p>

            {/* Search bar */}
            <div className="mt-8 flex flex-col sm:flex-row items-center gap-3 max-w-2xl mx-auto animate-slide-up">
              <div className="relative flex-1 w-full">
                <Icon
                  name="search"
                  size={20}
                  className="absolute top-1/2 -translate-y-1/2 start-4 text-ink-400 pointer-events-none"
                />
                <input
                  type="text"
                  className="input ps-12 text-base"
                  placeholder={t("home.hero.search.placeholder")}
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              <Link to="/browse" className="btn-primary w-full sm:w-auto">
                <Icon name="search" size={18} />
                {t("home.hero.search.button")}
              </Link>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row items-center justify-center gap-3 animate-slide-up">
              <Link to="/browse" className="btn-secondary w-full sm:w-auto">
                {t("home.hero.cta.browse")}
              </Link>
              <Link to="/login" className="btn-ghost w-full sm:w-auto">
                {t("home.hero.cta.list")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding">
        <div className="container-app">
          <div className="mb-10">
            <h2 className="text-xl sm:text-2xl font-bold text-ink-50">
              {t("home.categories.title")}
            </h2>
            <p className="mt-1.5 text-sm text-ink-400">
              {t("home.categories.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.key}
                to="/browse"
                className="card card-hover p-5 flex flex-col items-center text-center group"
              >
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-500/10 text-primary-400 mb-3 transition-all duration-200 group-hover:bg-primary-500/15 group-hover:scale-105">
                  <Icon name={cat.iconName} size={24} />
                </div>
                <span className="text-sm font-medium text-ink-100">
                  {t(cat.key as never)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Listings Section */}
      <section className="section-padding pt-0">
        <div className="container-app">
          <div className="flex items-end justify-between mb-8">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-ink-50">
                {t("home.featured.title")}
              </h2>
              <p className="mt-1.5 text-sm text-ink-400">
                {t("home.featured.subtitle")}
              </p>
            </div>
            <Link
              to="/browse"
              className="hidden sm:flex items-center gap-1 text-sm font-medium text-primary-400 hover:text-primary-300 transition-colors"
            >
              {t("home.featured.viewAll")}
              <Icon name="chevron-right" size={16} className="rtl:rotate-180" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-5">
            {demoListings.slice(0, 4).map((listing, i) => (
              <ListingCard key={i} listing={listing} />
            ))}
          </div>

          <div className="mt-6 sm:hidden">
            <Link to="/browse" className="btn-secondary w-full">
              {t("home.featured.viewAll")}
            </Link>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding pt-0">
        <div className="container-app">
          <div className="card-elevated p-8 sm:p-12">
            <h2 className="text-xl sm:text-2xl font-bold text-ink-50 text-center mb-10">
              {t("home.howItWorks.title")}
            </h2>
            <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
              {howItWorksSteps.map((step) => (
                <div key={step.num} className="text-center">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-400 mb-4 ring-1 ring-primary-500/20">
                    <Icon name={step.iconName} size={24} />
                  </div>
                  <h3 className="text-base font-semibold text-ink-50 mb-2">
                    {t(step.titleKey)}
                  </h3>
                  <p className="text-sm text-ink-400 leading-relaxed">
                    {t(step.descKey)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

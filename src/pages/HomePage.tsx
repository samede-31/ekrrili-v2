import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext";
import { categories } from "../data/categories";

export function HomePage() {
  const { t } = useI18n();

  return (
    <div className="animate-fade-in">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-primary-50 via-neutral-50 to-neutral-50">
        <div className="absolute inset-0 bg-grid-pattern opacity-[0.03]" />
        <div className="container-app relative section-padding">
          <div className="mx-auto max-w-3xl text-center">
            <span className="badge-primary mb-6 animate-slide-up">
              {t("app.description")}
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-neutral-900 leading-tight text-balance animate-slide-up">
              {t("home.hero.title")}
            </h1>
            <p className="mt-6 text-lg text-neutral-600 leading-relaxed max-w-2xl mx-auto animate-slide-up">
              {t("home.hero.subtitle")}
            </p>
            <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 animate-slide-up">
              <Link to="/browse" className="btn-primary w-full sm:w-auto">
                {t("home.hero.cta.browse")}
              </Link>
              <Link to="/login" className="btn-secondary w-full sm:w-auto">
                {t("home.hero.cta.list")}
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Categories Section */}
      <section className="section-padding">
        <div className="container-app">
          <div className="text-center mb-10">
            <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900">
              {t("home.categories.title")}
            </h2>
            <p className="mt-2 text-neutral-500">
              {t("home.categories.subtitle")}
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.key}
                to="/browse"
                className="card card-hover p-6 flex flex-col items-center text-center group"
              >
                <span className="text-4xl mb-3 group-hover:scale-110 transition-transform duration-200">
                  {cat.icon}
                </span>
                <span className="text-sm font-medium text-neutral-700">
                  {t(cat.key as never)}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="section-padding bg-white border-y border-neutral-200">
        <div className="container-app">
          <h2 className="text-2xl sm:text-3xl font-bold text-neutral-900 text-center mb-10">
            {t("home.howItWorks.title")}
          </h2>
          <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {[
              {
                num: "1",
                titleKey: "home.howItWorks.step1.title" as const,
                descKey: "home.howItWorks.step1.desc" as const,
              },
              {
                num: "2",
                titleKey: "home.howItWorks.step2.title" as const,
                descKey: "home.howItWorks.step2.desc" as const,
              },
              {
                num: "3",
                titleKey: "home.howItWorks.step3.title" as const,
                descKey: "home.howItWorks.step3.desc" as const,
              },
            ].map((step) => (
              <div key={step.num} className="text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-100 text-primary-700 text-xl font-bold mb-4">
                  {step.num}
                </div>
                <h3 className="text-lg font-semibold text-neutral-900 mb-2">
                  {t(step.titleKey)}
                </h3>
                <p className="text-sm text-neutral-500 leading-relaxed">
                  {t(step.descKey)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

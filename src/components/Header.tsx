import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext";
import { Logo } from "./Logo";
import { LanguageToggle } from "./LanguageToggle";
import { Icon } from "./Icons";
import type { TranslationKey } from "../i18n/translations";

const navItems: { to: string; labelKey: TranslationKey }[] = [
  { to: "/", labelKey: "nav.home" },
  { to: "/browse", labelKey: "nav.browse" },
];

export function Header() {
  const { t } = useI18n();
  const [mobileOpen, setMobileOpen] = useState(false);

  const linkClass = ({ isActive }: { isActive: boolean }) =>
    `px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 ${
      isActive
        ? "text-primary-300 bg-primary-500/10"
        : "text-ink-300 hover:text-ink-50 hover:bg-surface-elevated"
    }`;

  return (
    <header className="glass-header sticky top-0 z-50">
      <div className="container-app">
        <div className="flex h-16 items-center justify-between gap-4">
          <Logo />

          <nav className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={linkClass}
                end={item.to === "/"}
              >
                {t(item.labelKey)}
              </NavLink>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2">
            <LanguageToggle />
            <Link to="/login" className="btn-primary text-sm">
              {t("nav.login")}
            </Link>
          </div>

          <button
            className="md:hidden flex items-center justify-center rounded-lg p-2 text-ink-300 transition-colors hover:bg-surface-elevated hover:text-ink-50"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? t("nav.close") : t("nav.menu")}
            aria-expanded={mobileOpen}
          >
            <Icon name={mobileOpen ? "close" : "menu"} size={22} />
          </button>
        </div>

        {mobileOpen && (
          <nav className="md:hidden py-3 border-t border-ink-800/80 animate-slide-down">
            <div className="flex flex-col gap-1">
              {navItems.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={linkClass}
                  end={item.to === "/"}
                  onClick={() => setMobileOpen(false)}
                >
                  {t(item.labelKey)}
                </NavLink>
              ))}
              <NavLink
                to="/login"
                className={linkClass}
                onClick={() => setMobileOpen(false)}
              >
                {t("nav.login")}
              </NavLink>
              <NavLink
                to="/profile"
                className={linkClass}
                onClick={() => setMobileOpen(false)}
              >
                {t("nav.profile")}
              </NavLink>
              <div className="pt-2 border-t border-ink-800/80 mt-2">
                <LanguageToggle />
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}

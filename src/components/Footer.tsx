import { Link } from "react-router-dom";
import { useI18n } from "../i18n/I18nContext";
import { Logo } from "./Logo";
import type { TranslationKey } from "../i18n/translations";

const footerLinks: { labelKey: TranslationKey; to: string }[] = [
  { labelKey: "footer.about", to: "/" },
  { labelKey: "footer.contact", to: "/" },
  { labelKey: "footer.help", to: "/" },
  { labelKey: "footer.privacy", to: "/" },
  { labelKey: "footer.terms", to: "/" },
];

export function Footer() {
  const { t } = useI18n();

  return (
    <footer className="border-t border-ink-800/80 bg-surface-card mt-auto">
      <div className="container-app py-10">
        <div className="flex flex-col sm:flex-row justify-between gap-8">
          <div className="max-w-xs">
            <Logo />
            <p className="mt-3 text-sm text-ink-400 leading-relaxed">
              {t("app.tagline")}
            </p>
          </div>

          <div className="flex flex-wrap gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <Link
                key={link.labelKey}
                to={link.to}
                className="text-sm text-ink-400 hover:text-ink-100 transition-colors"
              >
                {t(link.labelKey)}
              </Link>
            ))}
          </div>
        </div>

        <div className="mt-8 pt-6 border-t border-ink-800/60">
          <p className="text-xs text-ink-500 text-center">
            {t("footer.rights")}
          </p>
        </div>
      </div>
    </footer>
  );
}

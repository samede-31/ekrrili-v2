import { useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { Link } from "react-router-dom";
import { Icon } from "../components/Icons";

export function LoginPage() {
  const { t } = useI18n();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
  };

  return (
    <div className="container-app section-padding animate-fade-in">
      <div className="mx-auto max-w-md">
        <div className="card p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-primary-500/10 text-primary-400 mb-4 ring-1 ring-primary-500/20">
              <Icon name="user" size={26} />
            </div>
            <h1 className="text-xl font-bold text-ink-50">
              {t("login.title")}
            </h1>
            <p className="mt-2 text-sm text-ink-400">
              {t("login.subtitle")}
            </p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label className="block text-sm font-medium text-ink-200 mb-1.5">
                {t("login.email.label")}
              </label>
              <input
                type="email"
                className="input"
                placeholder={t("login.email.placeholder")}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                autoComplete="email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-ink-200 mb-1.5">
                {t("login.password.label")}
              </label>
              <input
                type="password"
                className="input"
                placeholder={t("login.password.placeholder")}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                autoComplete="current-password"
              />
            </div>

            <button type="submit" className="btn-primary w-full">
              {t("login.submit")}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-ink-400">
            {t("login.signup")}
          </p>

          {/* Demo notice */}
          <div className="mt-6 flex items-start gap-2.5 rounded-xl bg-accent-500/10 border border-accent-500/20 px-4 py-3">
            <Icon name="shield" size={18} className="text-accent-400 shrink-0 mt-0.5" />
            <p className="text-xs text-accent-300 leading-relaxed">
              {t("login.note")}
            </p>
          </div>
        </div>

        <p className="mt-6 text-center">
          <Link
            to="/"
            className="flex items-center justify-center gap-1.5 text-sm text-ink-400 hover:text-ink-100 transition-colors"
          >
            <Icon name="arrow-left" size={16} className="rtl:rotate-180" />
            {t("login.back")}
          </Link>
        </p>
      </div>
    </div>
  );
}

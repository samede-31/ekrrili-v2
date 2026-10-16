import { useState } from "react";
import { useI18n } from "../i18n/I18nContext";
import { Link } from "react-router-dom";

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
          <div className="text-center mb-6">
            <h1 className="text-2xl font-bold text-neutral-900">
              {t("login.title")}
            </h1>
            <p className="mt-2 text-sm text-neutral-500">
              {t("login.subtitle")}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">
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
              <label className="block text-sm font-medium text-neutral-700 mb-1.5">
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

          <p className="mt-6 text-center text-sm text-neutral-500">
            {t("login.signup")}
          </p>

          <div className="mt-6 rounded-xl bg-warning-50 border border-warning-200 px-4 py-3">
            <p className="text-xs text-warning-800 text-center">
              {t("login.note")}
            </p>
          </div>
        </div>

        <p className="mt-6 text-center">
          <Link to="/" className="text-sm text-neutral-500 hover:text-neutral-900 transition-colors">
            ← {t("nav.home")}
          </Link>
        </p>
      </div>
    </div>
  );
}

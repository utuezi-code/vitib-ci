import { Link } from "react-router-dom";
import { useI18n } from "../../i18n/I18nContext";
import { contact } from "../../content/company";

export function Footer() {
  const { t, pick } = useI18n();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-white/10 bg-vitib-blue-dark">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-3">
          <div>
            <div className="font-display text-lg font-extrabold text-white">
              VITIB <span className="text-vitib-orange">2035</span>
            </div>
            <p className="mt-2 max-w-xs text-sm text-white/60">{t("footer.tagline")}</p>
          </div>
          <div className="text-sm text-white/70">
            <div className="mb-2 font-display font-semibold uppercase-spaced text-white/50">
              {t("contact.title")}
            </div>
            <div>{contact.phone}</div>
            <div>{contact.email}</div>
            <div className="mt-1 max-w-xs">{pick(contact.address)}</div>
          </div>
          <div className="text-sm text-white/70">
            <div className="mb-2 font-display font-semibold uppercase-spaced text-white/50">
              {t("nav.home")}
            </div>
            <ul className="flex flex-col gap-1.5">
              <li><Link to="/explorer" className="hover:text-vitib-orange">{t("nav.explorer")}</Link></li>
              <li><Link to="/portefeuille" className="hover:text-vitib-orange">{t("nav.portfolio")}</Link></li>
              <li><Link to="/a-propos" className="hover:text-vitib-orange">{t("nav.about")}</Link></li>
              <li><Link to="/contact" className="hover:text-vitib-orange">{t("nav.contact")}</Link></li>
            </ul>
          </div>
        </div>
        <div className="mt-8 border-t border-white/10 pt-4 text-xs text-white/40">
          © {year} VITIB S.A. {t("footer.rights")}
        </div>
      </div>
    </footer>
  );
}

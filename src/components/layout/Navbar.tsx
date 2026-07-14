import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { useI18n } from "../../i18n/I18nContext";
import { LanguageSwitch } from "./LanguageSwitch";

const links: { key: "nav.home" | "nav.explorer" | "nav.portfolio" | "nav.about" | "nav.contact"; to: string }[] = [
  { key: "nav.home", to: "/" },
  { key: "nav.explorer", to: "/explorer" },
  { key: "nav.portfolio", to: "/portefeuille" },
  { key: "nav.about", to: "/a-propos" },
  { key: "nav.contact", to: "/contact" },
];

export function Navbar() {
  const { t } = useI18n();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-vitib-blue-dark/80 backdrop-blur-md">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6">
        <Link to="/" className="flex items-center gap-2" onClick={() => setOpen(false)}>
          <svg viewBox="0 0 64 64" className="h-8 w-8">
            <circle cx="32" cy="32" r="32" fill="#0D2D6B" />
            <path
              d="M32 10c-9.4 0-17 7.6-17 17 0 6.4 3.5 12 8.7 15v4c0 1.1.9 2 2 2h12.6c1.1 0 2-.9 2-2v-4c5.2-3 8.7-8.6 8.7-15 0-9.4-7.6-17-17-17z"
              fill="#F5A623"
            />
            <rect x="26" y="50" width="12" height="4" rx="2" fill="#F5A623" />
          </svg>
          <span className="font-display text-lg font-extrabold tracking-tight text-white">
            VITIB <span className="text-vitib-orange">2035</span>
          </span>
        </Link>

        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => (
            <NavLink
              key={l.to}
              to={l.to}
              end={l.to === "/"}
              className={({ isActive }) =>
                `rounded-full px-4 py-2 font-display text-sm font-semibold transition-colors ${
                  isActive ? "bg-vitib-orange text-vitib-blue-dark" : "text-white/75 hover:text-white"
                }`
              }
            >
              {t(l.key)}
            </NavLink>
          ))}
          <div className="ml-2">
            <LanguageSwitch />
          </div>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitch />
          <button
            type="button"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-white/20 text-white"
          >
            <span className="sr-only">Menu</span>
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <div className="border-t border-white/10 px-4 pb-4 md:hidden">
          <div className="flex flex-col gap-1 pt-2">
            {links.map((l) => (
              <NavLink
                key={l.to}
                to={l.to}
                end={l.to === "/"}
                onClick={() => setOpen(false)}
                className={({ isActive }) =>
                  `rounded-lg px-3 py-2 font-display text-sm font-semibold ${
                    isActive ? "bg-vitib-orange text-vitib-blue-dark" : "text-white/80"
                  }`
                }
              >
                {t(l.key)}
              </NavLink>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}

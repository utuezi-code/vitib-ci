import { useI18n } from "../../i18n/I18nContext";

export function LanguageSwitch() {
  const { lang, setLang } = useI18n();

  return (
    <div className="flex items-center rounded-full border border-white/20 bg-white/5 p-0.5 text-xs font-display font-semibold">
      {(["fr", "en"] as const).map((l) => (
        <button
          key={l}
          type="button"
          onClick={() => setLang(l)}
          aria-pressed={lang === l}
          className={`rounded-full px-2.5 py-1 transition-colors ${
            lang === l ? "bg-vitib-orange text-vitib-blue-dark" : "text-white/60 hover:text-white"
          }`}
        >
          {l.toUpperCase()}
        </button>
      ))}
    </div>
  );
}

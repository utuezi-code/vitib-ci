import { SEO } from "../components/ui/SEO";
import { StatBadge } from "../components/ui/StatBadge";
import { keyFigures } from "../content/keyFigures";
import { aboutText } from "../content/company";
import { useI18n } from "../i18n/I18nContext";

export function About() {
  const { t, pick } = useI18n();

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <SEO title={t("about.title")} description={pick(aboutText)[0]} />

      <h1 className="font-display text-3xl font-bold text-white">{t("about.title")}</h1>

      <div className="mt-6 flex flex-col gap-4">
        {pick(aboutText).map((paragraph, i) => (
          <p key={i} className="text-white/75 leading-relaxed">
            {paragraph}
          </p>
        ))}
      </div>

      <h2 className="mt-12 font-display text-xl font-bold text-white">{t("about.stats.title")}</h2>
      <div className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-3">
        {keyFigures.map((figure) => (
          <StatBadge key={figure.id} figure={figure} />
        ))}
      </div>
    </div>
  );
}

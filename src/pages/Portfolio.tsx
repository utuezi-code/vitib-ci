import { Link } from "react-router-dom";
import { SEO } from "../components/ui/SEO";
import { axes } from "../content/axes";
import { getProjectsByAxis } from "../content/projects";
import { portfolioSummaryRows, portfolioTotalLabel } from "../content/portfolioSummary";
import { useI18n } from "../i18n/I18nContext";

export function Portfolio() {
  const { t, pick } = useI18n();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 print:px-0">
      <SEO title={t("portfolio.title")} description={t("portfolio.subtitle")} />

      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">{t("portfolio.title")}</h1>
          <p className="mt-1 text-sm text-white/60">{t("portfolio.subtitle")}</p>
        </div>
        <button
          type="button"
          onClick={() => window.print()}
          className="print:hidden rounded-full border border-white/20 px-4 py-2 text-xs font-display font-semibold text-white/80 hover:bg-white/10"
        >
          🖨 Print / PDF
        </button>
      </div>

      {/* Grouped list, by axis */}
      <div className="mt-10 flex flex-col gap-10">
        {axes.map((axis) => {
          const projects = getProjectsByAxis(axis.id);
          return (
            <section key={axis.id}>
              <div className="flex items-center gap-3">
                <span
                  className="inline-flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-bold text-white"
                  style={{ backgroundColor: axis.color }}
                >
                  {axis.id}
                </span>
                <h2 className="font-display text-lg font-bold text-white">{pick(axis.content).titre}</h2>
              </div>
              <div className="mt-4 overflow-hidden rounded-2xl border border-white/10">
                <table className="w-full text-left text-sm">
                  <thead className="bg-white/5 text-xs uppercase-spaced text-white/50">
                    <tr>
                      <th className="px-4 py-3">{t("portfolio.table.project")}</th>
                      <th className="px-4 py-3">{t("portfolio.table.investment")}</th>
                    </tr>
                  </thead>
                  <tbody>
                    {projects.map((project) => (
                      <tr key={project.id} className="border-t border-white/10 hover:bg-white/5">
                        <td className="px-4 py-3">
                          <Link to={`/projet/${project.slug}`} className="font-medium text-white hover:text-vitib-orange">
                            {project.id} — {pick(project.content).titre}
                          </Link>
                        </td>
                        <td className="px-4 py-3 text-white/80">
                          {project.investissement.montant !== null
                            ? pick(project.investissement.montantLabel)
                            : t("common.undetermined")}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          );
        })}
      </div>

      {/* Official summary table, reproduced verbatim from the VITIB source catalog */}
      <section className="mt-14">
        <h2 className="font-display text-xl font-bold text-white">{t("portfolio.table.total")}</h2>
        <div className="mt-4 overflow-x-auto rounded-2xl border border-white/10">
          <table className="w-full min-w-[520px] text-left text-sm">
            <thead className="bg-white/5 text-xs uppercase-spaced text-white/50">
              <tr>
                <th className="px-4 py-3">#</th>
                <th className="px-4 py-3">{t("portfolio.table.project")}</th>
                <th className="px-4 py-3">{t("portfolio.table.axis")}</th>
                <th className="px-4 py-3">{t("portfolio.table.investment")}</th>
              </tr>
            </thead>
            <tbody>
              {portfolioSummaryRows.map((row) => (
                <tr key={row.id} className="border-t border-white/10">
                  <td className="px-4 py-3 text-white/60">{row.id}</td>
                  <td className="px-4 py-3 text-white">{pick(row.titre)}</td>
                  <td className="px-4 py-3 text-white/60">{row.axeId}</td>
                  <td className="px-4 py-3 text-white/80">{pick(row.montantLabel)}</td>
                </tr>
              ))}
              <tr className="border-t border-white/20 bg-vitib-orange/10">
                <td colSpan={3} className="px-4 py-3 font-display font-bold text-vitib-orange">
                  {t("portfolio.table.total")}
                </td>
                <td className="px-4 py-3 font-display font-bold text-vitib-orange">{pick(portfolioTotalLabel)}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p className="mt-3 text-xs text-white/40">{t("portfolio.disclaimer")}</p>
      </section>
    </div>
  );
}

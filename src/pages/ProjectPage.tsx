import { Link, Navigate, useParams } from "react-router-dom";
import { SEO } from "../components/ui/SEO";
import { Button } from "../components/ui/Button";
import { getProjectBySlug } from "../content/projects";
import { getAxisById } from "../content/axes";
import { useI18n } from "../i18n/I18nContext";

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="rounded-2xl border border-white/10 bg-white/5 p-5 sm:p-6">
      <h2 className="font-display text-sm font-bold uppercase-spaced text-vitib-orange">{title}</h2>
      <div className="mt-3 text-sm leading-relaxed text-white/80 sm:text-base">{children}</div>
    </div>
  );
}

export function ProjectPage() {
  const { slug } = useParams<{ slug: string }>();
  const { pick, t } = useI18n();
  const project = slug ? getProjectBySlug(slug) : undefined;

  if (!project) return <Navigate to="/portefeuille" replace />;

  const c = pick(project.content);
  const axis = getAxisById(project.axeId);
  const montant = project.investissement.montant !== null ? pick(project.investissement.montantLabel) : t("common.undetermined");
  const detail = project.investissement.detail ? pick(project.investissement.detail) : null;

  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 print:max-w-none print:px-0">
      <SEO title={c.titre} description={c.contexte} />

      <Link to={axis ? `/axe/${axis.slug}` : "/portefeuille"} className="text-xs font-display font-semibold text-white/60 hover:text-white print:hidden">
        ← {t("project.back")}
      </Link>

      <div className="mt-4 flex flex-wrap items-center gap-2">
        {axis && (
          <span
            className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-bold text-white"
            style={{ backgroundColor: axis.color }}
          >
            {t("project.axis")} {axis.id} · {pick(axis.content).titre}
          </span>
        )}
        <span className="rounded-full bg-white/10 px-3 py-1 font-display text-xs font-bold text-white/70">
          {t("axis.badge")} {project.id}
        </span>
      </div>

      <h1 className="mt-4 font-display text-3xl font-extrabold text-white text-balance sm:text-4xl">{c.titre}</h1>

      <div className="mt-3 flex flex-wrap gap-1.5">
        {c.tags.map((tag) => (
          <span key={tag} className="rounded-full bg-vitib-blue-light/60 px-2.5 py-1 text-xs text-white/80">
            {tag}
          </span>
        ))}
      </div>

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-2xl border border-vitib-orange/40 bg-vitib-orange/10 p-4 sm:col-span-2">
          <div className="text-xs uppercase-spaced text-white/50">{t("project.investissement")}</div>
          <div className="mt-1 font-display text-xl font-bold text-vitib-orange sm:text-2xl">{montant}</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs uppercase-spaced text-white/50">{t("project.promoteur")}</div>
          <div className="mt-1 text-sm font-semibold text-white">{project.promoteur}</div>
        </div>
        <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
          <div className="text-xs uppercase-spaced text-white/50">{t("project.emplacement")}</div>
          <div className="mt-1 text-sm font-semibold text-white">{c.emplacement}</div>
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-5">
        <Section title={t("project.contexte")}>
          <p>{c.contexte}</p>
        </Section>

        <Section title={t("project.objectifs")}>
          <ul className="list-inside list-disc space-y-1.5">
            {c.objectifs.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </Section>

        <Section title={t("project.composantes")}>
          <ul className="list-inside list-disc space-y-1.5">
            {c.composantes.map((o, i) => (
              <li key={i}>{o}</li>
            ))}
          </ul>
        </Section>

        <Section title={t("project.impact")}>
          <p>{c.impactStrategique}</p>
        </Section>

        {detail && (
          <Section title={t("project.investissement")}>
            <p>{detail}</p>
          </Section>
        )}

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Section title={t("project.partenaires")}>
            <ul className="list-inside list-disc space-y-1">
              {c.partenaires.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </Section>
          <Section title={t("project.cibles")}>
            <ul className="list-inside list-disc space-y-1">
              {c.cibles.map((p, i) => (
                <li key={i}>{p}</li>
              ))}
            </ul>
          </Section>
        </div>
      </div>

      <div className="mt-10 print:hidden">
        <Button to="/contact" variant="primary">
          {t("project.cta.contact")}
        </Button>
      </div>
    </div>
  );
}

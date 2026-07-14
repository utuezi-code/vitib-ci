import { Link, Navigate, useParams } from "react-router-dom";
import { SEO } from "../components/ui/SEO";
import { ProjectCard } from "../components/ui/ProjectCard";
import { getAxisBySlug } from "../content/axes";
import { getProjectsByAxis } from "../content/projects";
import { useI18n } from "../i18n/I18nContext";

export function AxisPage() {
  const { slug } = useParams<{ slug: string }>();
  const { pick, t } = useI18n();
  const axis = slug ? getAxisBySlug(slug) : undefined;

  if (!axis) return <Navigate to="/portefeuille" replace />;

  const projects = getProjectsByAxis(axis.id);
  const content = pick(axis.content);

  return (
    <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
      <SEO title={content.titre} description={content.description} />

      <Link to="/portefeuille" className="text-xs font-display font-semibold text-white/60 hover:text-white">
        ← {t("nav.portfolio")}
      </Link>

      <div className="mt-4 flex items-start gap-4">
        <span
          className="mt-1 inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full font-display text-lg font-bold text-white"
          style={{ backgroundColor: axis.color }}
        >
          {axis.id}
        </span>
        <div>
          <span className="text-xs uppercase-spaced text-white/50">{t("axis.badge")} {axis.id}</span>
          <h1 className="font-display text-3xl font-bold text-white text-balance">{content.titre}</h1>
          <p className="mt-2 max-w-2xl text-white/70">{content.description}</p>
          <p className="mt-1 text-sm text-white/50">{content.zone}</p>
        </div>
      </div>

      <div className="mt-10">
        <h2 className="text-xs uppercase-spaced text-white/50">{t("axis.projects")}</h2>
        <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </div>
  );
}

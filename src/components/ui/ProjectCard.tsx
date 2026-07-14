import { Link } from "react-router-dom";
import type { Project } from "../../content/types";
import { useI18n } from "../../i18n/I18nContext";
import { getAxisById } from "../../content/axes";

export function ProjectCard({ project }: { project: Project }) {
  const { pick, t } = useI18n();
  const c = pick(project.content);
  const axis = getAxisById(project.axeId);

  return (
    <Link
      to={`/projet/${project.slug}`}
      className="group block rounded-2xl border border-white/10 bg-white/5 p-5 transition-all hover:border-vitib-orange/50 hover:bg-white/10"
    >
      <div className="flex items-center justify-between gap-2">
        <span
          className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full font-display text-xs font-bold text-white"
          style={{ backgroundColor: axis?.color ?? "#0D2D6B" }}
        >
          {project.id}
        </span>
        <span className="font-display text-xs font-semibold text-vitib-orange">
          {project.investissement.montantLabel ? pick(project.investissement.montantLabel) : t("common.undetermined")}
        </span>
      </div>
      <h3 className="mt-3 font-display text-lg font-bold text-white group-hover:text-vitib-orange transition-colors">
        {c.titre}
      </h3>
      <div className="mt-2 flex flex-wrap gap-1.5">
        {c.tags.slice(0, 3).map((tag) => (
          <span key={tag} className="rounded-full bg-vitib-blue-light/60 px-2.5 py-0.5 text-[11px] text-white/80">
            {tag}
          </span>
        ))}
      </div>
      <div className="mt-3 text-sm font-medium text-vitib-orange/90 opacity-0 transition-opacity group-hover:opacity-100">
        {t("common.readMore")} →
      </div>
    </Link>
  );
}

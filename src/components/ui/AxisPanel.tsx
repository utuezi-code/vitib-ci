import { AnimatePresence, motion } from "framer-motion";
import { getAxisById } from "../../content/axes";
import { getProjectsByAxis } from "../../content/projects";
import { useI18n } from "../../i18n/I18nContext";
import { ProjectCard } from "./ProjectCard";

interface AxisPanelProps {
  axisId: number | null;
  onClose: () => void;
}

export function AxisPanel({ axisId, onClose }: AxisPanelProps) {
  const { pick, t } = useI18n();
  const axis = axisId !== null ? getAxisById(axisId) : undefined;
  const projects = axis ? getProjectsByAxis(axis.id) : [];

  return (
    <AnimatePresence>
      {axis && (
        <motion.aside
          initial={{ x: "100%", opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          exit={{ x: "100%", opacity: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 30 }}
          className="absolute inset-y-0 right-0 z-30 flex w-full max-w-sm flex-col overflow-y-auto border-l border-white/10 bg-vitib-blue-dark/95 p-5 shadow-2xl backdrop-blur-lg sm:p-6"
        >
          <button
            type="button"
            onClick={onClose}
            className="mb-4 self-start rounded-full border border-white/20 px-4 py-1.5 text-xs font-display font-semibold text-white/80 hover:bg-white/10"
          >
            ← {t("axis.backToMap")}
          </button>

          <span
            className="inline-flex w-fit items-center gap-1.5 rounded-full px-3 py-1 font-display text-xs font-bold text-white"
            style={{ backgroundColor: axis.color }}
          >
            {t("axis.badge")} {axis.id}
          </span>
          <h2 className="mt-3 font-display text-2xl font-bold text-white text-balance">
            {pick(axis.content).titre}
          </h2>
          <p className="mt-2 text-sm text-white/70">{pick(axis.content).description}</p>

          <div className="mt-6 text-xs uppercase-spaced text-white/50">{t("axis.projects")}</div>
          <div className="mt-3 flex flex-col gap-3">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}

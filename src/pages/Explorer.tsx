import { lazy, Suspense, useState } from "react";
import { Link } from "react-router-dom";
import { SEO } from "../components/ui/SEO";
import { AxisPanel } from "../components/ui/AxisPanel";
import { Map2D } from "../components/fallback/Map2D";
import { useI18n } from "../i18n/I18nContext";
import { useWebGL } from "../hooks/useWebGL";
import { useIsMobile } from "../hooks/useIsMobile";
import { axes } from "../content/axes";

const Scene3D = lazy(() => import("../components/scene/Scene3D").then((m) => ({ default: m.Scene3D })));

export function Explorer() {
  const { t, pick } = useI18n();
  const [selectedAxisId, setSelectedAxisId] = useState<number | null>(null);
  const webglOk = useWebGL();
  const isMobile = useIsMobile();
  const use3D = webglOk && !isMobile;

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
      <SEO title={t("explorer.title")} description={t("home.axes.subtitle")} />

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="font-display text-2xl font-bold text-white sm:text-3xl">{t("explorer.title")}</h1>
          <p className="mt-1 text-sm text-white/60">
            {use3D ? t("explorer.instructions.desktop") : t("explorer.instructions.mobile")}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {selectedAxisId !== null && (
            <button
              type="button"
              onClick={() => setSelectedAxisId(null)}
              className="rounded-full border border-white/20 px-4 py-2 text-xs font-display font-semibold text-white/80 hover:bg-white/10"
            >
              ← {t("explorer.back")}
            </button>
          )}
          <Link
            to="/portefeuille"
            className="rounded-full border border-vitib-orange/50 bg-vitib-orange/10 px-4 py-2 text-xs font-display font-semibold text-vitib-orange hover:bg-vitib-orange/20"
          >
            {t("explorer.listMode")}
          </Link>
        </div>
      </div>

      <div className="relative mt-6 h-[65vh] min-h-[420px] w-full overflow-hidden rounded-3xl border border-white/10 bg-vitib-blue">
        {use3D ? (
          <Suspense
            fallback={
              <div className="flex h-full w-full items-center justify-center text-sm text-white/60">
                {t("explorer.loading")}
              </div>
            }
          >
            <Scene3D selectedAxisId={selectedAxisId} onSelectAxis={setSelectedAxisId} />
          </Suspense>
        ) : (
          <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-4">
            <p className="text-center text-xs text-white/50">{t("explorer.fallback.notice")}</p>
            <Map2D selectedAxisId={selectedAxisId} onSelectAxis={setSelectedAxisId} />
          </div>
        )}

        <AxisPanel axisId={selectedAxisId} onClose={() => setSelectedAxisId(null)} />
      </div>

      {/* Keyboard/screen-reader accessible alternative to clicking 3D hotspots. */}
      <nav aria-label={t("axis.projects")} className="mt-6">
        <h2 className="sr-only">{t("explorer.title")}</h2>
        <ul className="flex flex-wrap gap-2">
          {axes.map((axis) => (
            <li key={axis.id}>
              <button
                type="button"
                onClick={() => setSelectedAxisId(axis.id)}
                aria-pressed={selectedAxisId === axis.id}
                className={`rounded-full border px-3 py-1.5 text-xs font-display font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-vitib-orange ${
                  selectedAxisId === axis.id
                    ? "border-vitib-orange bg-vitib-orange text-vitib-blue-dark"
                    : "border-white/15 bg-white/5 text-white/70 hover:bg-white/10"
                }`}
              >
                {axis.id}. {pick(axis.content).titre}
              </button>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  );
}

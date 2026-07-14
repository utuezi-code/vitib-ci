import { lazy, Suspense } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import { SEO } from "../components/ui/SEO";
import { Button } from "../components/ui/Button";
import { StatBadge } from "../components/ui/StatBadge";
import { useI18n } from "../i18n/I18nContext";
import { useWebGL } from "../hooks/useWebGL";
import { useIsMobile } from "../hooks/useIsMobile";
import { heroTitle, heroSubtitle, visionParagraphs, exploreCta } from "../content/vision";
import { keyFigures } from "../content/keyFigures";
import { axes } from "../content/axes";

const HeroScene = lazy(() => import("../components/scene/HeroScene").then((m) => ({ default: m.HeroScene })));

export function Home() {
  const { pick, t } = useI18n();
  const webglOk = useWebGL();
  const isMobile = useIsMobile();
  const show3D = webglOk && !isMobile;

  return (
    <div>
      <SEO
        title={pick(heroTitle)}
        description={pick(visionParagraphs)[0]}
      />

      <section className="relative flex min-h-[85vh] items-center overflow-hidden">
        <div className="absolute inset-0">
          {show3D ? (
            <Suspense fallback={<div className="h-full w-full bg-gradient-to-b from-vitib-blue to-vitib-blue-dark" />}>
              <HeroScene />
            </Suspense>
          ) : (
            <div
              className="h-full w-full"
              style={{
                background:
                  "radial-gradient(circle at 30% 20%, #1f3b57 0%, #0d2d6b 45%, #081d47 100%)",
              }}
            />
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-vitib-blue-dark via-vitib-blue-dark/40 to-vitib-blue-dark/10" />
        </div>

        <div className="relative z-10 mx-auto max-w-4xl px-4 text-center sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <span className="inline-block rounded-full border border-vitib-orange/50 bg-vitib-orange/10 px-4 py-1.5 text-xs font-display font-bold uppercase-spaced text-vitib-orange">
              VITIB · Grand-Bassam · Côte d'Ivoire
            </span>
            <h1 className="mt-6 font-display text-4xl font-extrabold leading-tight text-white text-balance sm:text-6xl">
              {pick(heroTitle)}
            </h1>
            <p className="mx-auto mt-5 max-w-2xl text-base text-white/80 sm:text-lg">
              {pick(heroSubtitle)}
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
              <Button to="/explorer" variant="primary">
                {pick(exploreCta)}
              </Button>
              <Button to="/portefeuille" variant="secondary">
                {t("home.cta.list")}
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="text-center font-display text-2xl font-bold text-white sm:text-3xl">
          {t("home.stats.title")}
        </h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
          {keyFigures.map((figure) => (
            <StatBadge key={figure.id} figure={figure} />
          ))}
        </div>
      </section>

      <section className="border-t border-white/10 bg-vitib-blue/40 py-16">
        <div className="mx-auto max-w-3xl px-4 text-center sm:px-6">
          {visionParagraphs.fr.map((_, i) => (
            <p key={i} className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base">
              {pick(visionParagraphs)[i]}
            </p>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="text-center">
          <h2 className="font-display text-2xl font-bold text-white sm:text-3xl">{t("home.axes.title")}</h2>
          <p className="mx-auto mt-2 max-w-xl text-sm text-white/60">{t("home.axes.subtitle")}</p>
        </div>
        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {axes.map((axis) => (
            <Link
              key={axis.id}
              to={`/axe/${axis.slug}`}
              className="group rounded-2xl border border-white/10 bg-white/5 p-5 transition-all hover:border-vitib-orange/50 hover:bg-white/10"
            >
              <span
                className="inline-flex h-8 w-8 items-center justify-center rounded-full font-display text-sm font-bold text-white"
                style={{ backgroundColor: axis.color }}
              >
                {axis.id}
              </span>
              <h3 className="mt-3 font-display text-base font-bold text-white group-hover:text-vitib-orange">
                {pick(axis.content).titre}
              </h3>
              <p className="mt-1.5 text-sm text-white/60">{pick(axis.content).description}</p>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}

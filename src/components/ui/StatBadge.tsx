import type { KeyFigure } from "../../content/types";
import { useI18n } from "../../i18n/I18nContext";

export function StatBadge({ figure }: { figure: KeyFigure }) {
  const { pick } = useI18n();
  return (
    <div
      className={`rounded-2xl border px-5 py-4 text-center backdrop-blur ${
        figure.highlight
          ? "border-vitib-orange/60 bg-vitib-orange/10"
          : "border-white/10 bg-white/5"
      }`}
    >
      <div
        className={`font-display text-2xl font-bold sm:text-3xl ${
          figure.highlight ? "text-vitib-orange" : "text-white"
        }`}
      >
        {figure.value}
      </div>
      <div className="mt-1 text-xs uppercase-spaced text-white/60">{pick(figure.label)}</div>
    </div>
  );
}

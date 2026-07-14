import { axes } from "../../content/axes";
import { useI18n } from "../../i18n/I18nContext";

interface Map2DProps {
  selectedAxisId: number | null;
  onSelectAxis: (id: number) => void;
}

export function Map2D({ selectedAxisId, onSelectAxis }: Map2DProps) {
  const { pick, t } = useI18n();

  return (
    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-white/10 shadow-2xl sm:aspect-[16/10]">
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(115deg, #356b4a 0%, #356b4a 58%, #e4d9b8 60%, #1f6fa0 64%, #185a83 100%)",
        }}
      />
      {/* Main avenue */}
      <div className="absolute inset-y-0 left-1/2 w-[6%] -translate-x-1/2 bg-[#33465e]" />
      {/* Entrance marker */}
      <div className="absolute bottom-[6%] left-1/2 h-[4%] w-[16%] -translate-x-1/2 rounded bg-vitib-orange" />

      {axes.map((axis) => {
        const selected = selectedAxisId === axis.id;
        return (
          <button
            key={axis.id}
            type="button"
            onClick={() => onSelectAxis(axis.id)}
            style={{ top: `${axis.position.top}%`, left: `${axis.position.left}%` }}
            className="group absolute -translate-x-1/2 -translate-y-1/2 focus:outline-none"
            aria-pressed={selected}
          >
            <span
              className={`block h-5 w-5 rounded-full border-2 border-white shadow-lg transition-transform group-hover:scale-125 group-focus-visible:scale-125 ${
                selected ? "scale-150 ring-4 ring-vitib-orange/60" : ""
              }`}
              style={{ backgroundColor: axis.color }}
            />
            <span
              className={`pointer-events-none absolute left-1/2 top-full mt-1 -translate-x-1/2 whitespace-nowrap rounded-full border px-2 py-0.5 text-[10px] font-display font-bold shadow sm:text-xs ${
                selected
                  ? "border-vitib-orange bg-vitib-orange text-vitib-blue-dark"
                  : "border-white/30 bg-vitib-blue-dark/90 text-white opacity-0 group-hover:opacity-100 group-focus-visible:opacity-100"
              }`}
            >
              {t("axis.badge")} {axis.id} — {pick(axis.content).titre}
            </span>
          </button>
        );
      })}
    </div>
  );
}

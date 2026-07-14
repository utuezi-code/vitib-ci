import { useRef, useState } from "react";
import { useFrame } from "@react-three/fiber";
import { Html } from "@react-three/drei";
import { MathUtils, type Mesh } from "three";
import type { Axis } from "../../content/types";
import { useI18n } from "../../i18n/I18nContext";

interface HotspotProps {
  axis: Axis;
  selected: boolean;
  onSelect: (id: number) => void;
}

export function Hotspot({ axis, selected, onSelect }: HotspotProps) {
  const meshRef = useRef<Mesh>(null);
  const [hovered, setHovered] = useState(false);
  const { pick, t } = useI18n();

  useFrame(({ clock }) => {
    const time = clock.getElapsedTime();
    if (!meshRef.current) return;
    meshRef.current.position.y = 2.2 + Math.sin(time * 2 + axis.id) * 0.25;
    const targetScale = selected ? 1.35 : hovered ? 1.15 : 1;
    const nextScale = MathUtils.lerp(meshRef.current.scale.x, targetScale, 0.15);
    meshRef.current.scale.setScalar(nextScale);
  });

  return (
    <group position={[axis.position.x, 0, axis.position.z]}>
      <mesh
        ref={meshRef}
        onClick={(e) => {
          e.stopPropagation();
          onSelect(axis.id);
        }}
        onPointerOver={(e) => {
          e.stopPropagation();
          setHovered(true);
          document.body.style.cursor = "pointer";
        }}
        onPointerOut={() => {
          setHovered(false);
          document.body.style.cursor = "auto";
        }}
      >
        <coneGeometry args={[1.3, 3.2, 6]} />
        <meshStandardMaterial
          color={axis.color}
          emissive={axis.color}
          emissiveIntensity={selected ? 0.7 : hovered ? 0.45 : 0.25}
          flatShading
        />
      </mesh>
      <mesh position={[0, 0.02, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[1.6, 2.1, 32]} />
        <meshBasicMaterial color={axis.color} transparent opacity={selected ? 0.6 : 0.3} />
      </mesh>

      <Html position={[0, 5.6, 0]} center style={{ pointerEvents: "none" }} occlude={false}>
        <div
          className={`select-none whitespace-nowrap rounded-full border px-3 py-1 font-display text-[11px] font-bold shadow-lg transition-all ${
            selected
              ? "border-vitib-orange bg-vitib-orange text-vitib-blue-dark scale-110"
              : "border-white/30 bg-vitib-blue-dark/85 text-white"
          }`}
        >
          <span className="mr-1 opacity-70">{t("axis.badge")} {axis.id}</span>
          {pick(axis.content).titre}
        </div>
      </Html>
    </group>
  );
}

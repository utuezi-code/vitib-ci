import { useMemo } from "react";
import type { Axis } from "../../content/types";

/** Deterministic seeded PRNG so building layouts stay stable across re-renders. */
function mulberry32(seed: number) {
  return function () {
    seed |= 0;
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function Palm({ position }: { position: [number, number, number] }) {
  return (
    <group position={position}>
      <mesh position={[0, 1.4, 0]} castShadow>
        <cylinderGeometry args={[0.12, 0.2, 2.8, 6]} />
        <meshStandardMaterial color="#8a6a4a" flatShading />
      </mesh>
      {[0, 1, 2, 3, 4].map((i) => (
        <mesh
          key={i}
          position={[Math.cos((i / 5) * Math.PI * 2) * 0.6, 2.9, Math.sin((i / 5) * Math.PI * 2) * 0.6]}
          rotation={[0.5, (i / 5) * Math.PI * 2, 0]}
        >
          <coneGeometry args={[0.35, 1.6, 4]} />
          <meshStandardMaterial color="#2f9e62" flatShading />
        </mesh>
      ))}
    </group>
  );
}

function BuildingCluster({ axis }: { axis: Axis }) {
  const rand = useMemo(() => mulberry32(axis.id * 1000 + 7), [axis.id]);
  const buildings = useMemo(() => {
    const count = 3 + Math.floor(rand() * 3);
    return Array.from({ length: count }, () => {
      const w = 2.4 + rand() * 2.2;
      const d = 2.4 + rand() * 2.2;
      const h = 2 + rand() * (axis.id === 4 ? 8 : 5);
      const ox = (rand() - 0.5) * 9;
      const oz = (rand() - 0.5) * 9;
      const lighten = rand() * 0.25;
      return { w, d, h, ox, oz, lighten };
    });
  }, [rand, axis.id]);

  return (
    <group position={[axis.position.x, 0, axis.position.z]}>
      {buildings.map((b, i) => (
        <mesh key={i} position={[b.ox, b.h / 2, b.oz]} castShadow receiveShadow>
          <boxGeometry args={[b.w, b.h, b.d]} />
          <meshStandardMaterial color={axis.color} flatShading roughness={0.7} />
        </mesh>
      ))}
    </group>
  );
}

export function MapModel({ axes }: { axes: Axis[] }) {
  const palms = useMemo(() => {
    const rand = mulberry32(42);
    const positions: [number, number, number][] = [];
    for (let i = 0; i < 14; i++) {
      const side = i % 2 === 0 ? 1 : -1;
      positions.push([32 + rand() * 8, 0, side * (10 + rand() * 35)]);
    }
    for (let i = 0; i < 8; i++) {
      positions.push([-8 + rand() * 16, 0, 38 + rand() * 6]);
    }
    return positions;
  }, []);

  return (
    <group>
      {/* Ground */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[-5, 0, 0]} receiveShadow>
        <planeGeometry args={[110, 110]} />
        <meshStandardMaterial color="#356b4a" flatShading />
      </mesh>

      {/* Ocean, east edge (Grand-Bassam coastline) */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[46, -0.05, 0]}>
        <planeGeometry args={[42, 130]} />
        <meshStandardMaterial color="#1f6fa0" flatShading roughness={0.3} />
      </mesh>
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[27, 0, 0]}>
        <planeGeometry args={[3, 130]} />
        <meshStandardMaterial color="#e4d9b8" flatShading />
      </mesh>

      {/* Main avenue, north-south */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, 0.02, 0]}>
        <planeGeometry args={[5, 100]} />
        <meshStandardMaterial color="#33465e" flatShading />
      </mesh>
      {/* Entrance gate marker */}
      <mesh position={[0, 2, 44]}>
        <boxGeometry args={[8, 4, 1]} />
        <meshStandardMaterial color="#F5A623" flatShading />
      </mesh>

      {axes.map((axis) => (
        <BuildingCluster key={axis.id} axis={axis} />
      ))}

      {palms.map((p, i) => (
        <Palm key={i} position={p} />
      ))}
    </group>
  );
}

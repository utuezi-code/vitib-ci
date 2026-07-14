import { Suspense, useRef } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sky } from "@react-three/drei";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { axes } from "../../content/axes";
import { MapModel } from "./MapModel";
import { Hotspot } from "./Hotspot";
import { CameraRig } from "./CameraRig";

interface Scene3DProps {
  selectedAxisId: number | null;
  onSelectAxis: (id: number) => void;
}

export function Scene3D({ selectedAxisId, onSelectAxis }: Scene3DProps) {
  const controlsRef = useRef<OrbitControlsImpl>(null);

  return (
    <Canvas
      shadows
      camera={{ position: [0, 52, 66], fov: 42 }}
      dpr={[1, 1.75]}
      gl={{ antialias: true, powerPreference: "high-performance" }}
    >
      <Suspense fallback={null}>
        <Sky sunPosition={[50, 40, -20]} turbidity={6} rayleigh={1.2} />
        <ambientLight intensity={0.65} />
        <directionalLight
          position={[30, 45, 20]}
          intensity={1.1}
          castShadow
          shadow-mapSize={[1024, 1024]}
        />
        <hemisphereLight intensity={0.35} groundColor="#2a4a3a" />

        <MapModel axes={axes} />

        {axes.map((axis) => (
          <Hotspot key={axis.id} axis={axis} selected={selectedAxisId === axis.id} onSelect={onSelectAxis} />
        ))}

        <CameraRig selectedAxisId={selectedAxisId} controlsRef={controlsRef} />

        <OrbitControls
          ref={controlsRef}
          makeDefault
          enableDamping
          dampingFactor={0.08}
          minDistance={14}
          maxDistance={95}
          maxPolarAngle={Math.PI / 2.15}
          minPolarAngle={0.15}
          target={[0, 0, 0]}
        />
      </Suspense>
    </Canvas>
  );
}

import { Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Sky } from "@react-three/drei";
import { axes } from "../../content/axes";
import { MapModel } from "./MapModel";

/** Non-interactive, auto-orbiting preview used as the home page hero backdrop. */
export function HeroScene() {
  return (
    <Canvas camera={{ position: [0, 46, 60], fov: 45 }} dpr={[1, 1.5]}>
      <Suspense fallback={null}>
        <Sky sunPosition={[50, 40, -20]} turbidity={6} rayleigh={1.2} />
        <ambientLight intensity={0.7} />
        <directionalLight position={[30, 45, 20]} intensity={1.1} />
        <hemisphereLight intensity={0.35} groundColor="#2a4a3a" />
        <MapModel axes={axes} />
        <OrbitControls
          enableZoom={false}
          enablePan={false}
          enableRotate={false}
          autoRotate
          autoRotateSpeed={0.6}
          target={[0, 0, 0]}
        />
      </Suspense>
    </Canvas>
  );
}

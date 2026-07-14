import { useEffect, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Vector3 } from "three";
import type { OrbitControls as OrbitControlsImpl } from "three-stdlib";
import { axes } from "../../content/axes";

const OVERVIEW_POSITION = new Vector3(0, 52, 66);
const OVERVIEW_TARGET = new Vector3(0, 0, 0);
const DURATION = 1.1; // seconds

function easeInOutCubic(t: number) {
  return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
}

function computeAxisView(axisId: number) {
  const axis = axes.find((a) => a.id === axisId);
  if (!axis) return { position: OVERVIEW_POSITION.clone(), target: OVERVIEW_TARGET.clone() };

  const target = new Vector3(axis.position.x, 1.5, axis.position.z);
  const dir = new Vector3(axis.position.x, 0, axis.position.z);
  if (dir.lengthSq() < 0.001) dir.set(0, 0, 1);
  dir.normalize();

  const position = new Vector3(
    axis.position.x + dir.x * 16,
    16,
    axis.position.z + dir.z * 16 + 6
  );

  return { position, target };
}

interface CameraRigProps {
  selectedAxisId: number | null;
  controlsRef: React.RefObject<OrbitControlsImpl | null>;
}

export function CameraRig({ selectedAxisId, controlsRef }: CameraRigProps) {
  const transition = useRef({
    from: OVERVIEW_POSITION.clone(),
    to: OVERVIEW_POSITION.clone(),
    fromTarget: OVERVIEW_TARGET.clone(),
    toTarget: OVERVIEW_TARGET.clone(),
    t: 1,
  });

  useEffect(() => {
    const controls = controlsRef.current;
    const currentPos = controls ? controls.object.position.clone() : OVERVIEW_POSITION.clone();
    const currentTarget = controls ? controls.target.clone() : OVERVIEW_TARGET.clone();

    const { position, target } =
      selectedAxisId === null
        ? { position: OVERVIEW_POSITION.clone(), target: OVERVIEW_TARGET.clone() }
        : computeAxisView(selectedAxisId);

    transition.current = {
      from: currentPos,
      to: position,
      fromTarget: currentTarget,
      toTarget: target,
      t: 0,
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedAxisId]);

  useFrame((_, delta) => {
    const tr = transition.current;
    const controls = controlsRef.current;
    if (!controls || tr.t >= 1) return;

    tr.t = Math.min(1, tr.t + delta / DURATION);
    const e = easeInOutCubic(tr.t);

    controls.object.position.lerpVectors(tr.from, tr.to, e);
    controls.target.lerpVectors(tr.fromTarget, tr.toTarget, e);
    controls.update();
  });

  return null;
}

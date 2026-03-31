import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface FirewallScanLineProps {
  color?: string;
  animationIntensity?: number;
}

const BOTTOM_Y = -0.72;
const TOP_Y = 0.72;
const FACE_Z = 0.145; // just in front of the wall face
const CYCLE_DURATION = 2.8; // seconds per sweep

/**
 * A glowing horizontal beam that sweeps bottom-to-top across the wall face,
 * fading out near the top, then instantly resetting — simulating an active scan.
 */
export function FirewallScanLine({
  color = "#00E5FF",
  animationIntensity = 1,
}: FirewallScanLineProps) {
  const ref = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion || !ref.current) return;
    const t = clock.elapsedTime * animationIntensity;
    const cycle = (t % CYCLE_DURATION) / CYCLE_DURATION; // 0 → 1
    ref.current.position.y = BOTTOM_Y + cycle * (TOP_Y - BOTTOM_Y);
    const mat = ref.current.material as THREE.MeshBasicMaterial;
    mat.opacity = cycle > 0.85 ? 0.75 * (1 - (cycle - 0.85) / 0.15) : 0.75;
  });

  return (
    <mesh ref={ref} position={[0, BOTTOM_Y, FACE_Z]}>
      <boxGeometry args={[2.08, 0.028, 0.002]} />
      <meshBasicMaterial
        color={color}
        toneMapped={false}
        transparent
        opacity={0.75}
      />
    </mesh>
  );
}

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface TrendBarsProps {
  primaryColor: string;
  animationIntensity: number;
}

// Three ascending step bars — taller and wider than the arrow to read as the main chart.
// Disc top surface is at y = -0.665 (disc center -0.7, half-height 0.035).
const STEPS: [number, number][] = [
  [-0.72, 0.45],
  [-0.20, 0.72],
  [ 0.28, 1.00],
];

/**
 * Ascending staircase bars that form the chart body behind the arrow.
 * Made prominent (wide, tall, high-opacity) so they read as the main
 * data visual, with the arrow as the summary "trend" overlay.
 *
 * On mount: bars rise from flat (staggered ease-out cubic).
 * Idle:     subtle per-bar breathing.
 */
export function TrendBars({ primaryColor, animationIntensity }: TrendBarsProps) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([null, null, null]);
  const progressRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }, delta) => {
    if (reducedMotion) {
      progressRef.current = 1; // skip the mount animation: few frames may ever be rendered
    } else if (progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + delta * 0.9);
    }

    STEPS.forEach(([, height], i) => {
      const mesh = meshRefs.current[i];
      if (!mesh) return;

      // Staggered ease-out cubic
      const stagger = i * 0.14;
      const rawP = Math.max(0, progressRef.current - stagger);
      const eased = 1 - Math.pow(1 - Math.min(rawP, 1), 3);

      const breathe = reducedMotion
        ? 0
        : Math.sin(clock.elapsedTime * animationIntensity * 1.0 + i * 1.1) * 0.014;

      const scaleY = eased * (1 + breathe);
      mesh.scale.y = scaleY;
      // Pin bar bottom to disc top surface (y = -0.665)
      mesh.position.y = -0.665 + (height / 2) * scaleY;
    });
  });

  return (
    <group>
      {STEPS.map(([x, height], i) => (
        <mesh
          key={i}
          ref={(el) => { meshRefs.current[i] = el as THREE.Mesh | null; }}
          position={[x, -0.665 + height / 2, -0.12]}
          castShadow
        >
          <boxGeometry args={[0.32, height, 0.22]} />
          <meshStandardMaterial
            color={primaryColor}
            roughness={0.35}
            metalness={0.1}
            opacity={0.75}
            transparent
          />
        </mesh>
      ))}
    </group>
  );
}

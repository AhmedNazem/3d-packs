import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface ChartBarsProps {
  primaryColor: string;
  accentColor: string;
  animationIntensity: number;
}

const BAR_WIDTH = 0.5;
const BAR_DEPTH = 0.62;

// [x-position, full height, isAccent]
const BARS: [number, number, boolean][] = [
  [-1.05, 0.9,  false],
  [-0.35, 1.55, false],
  [ 0.35, 1.15, false],
  [ 1.05, 2.05, true ],  // tallest — accent highlight
];

/**
 * Animated bar columns.
 *
 * On mount: bars rise from 0 → full height (ease-out cubic, staggered).
 * Idle:     each bar gently breathes with a sin offset.
 * Accent:   tallest bar pulses emissive intensity.
 */
export function ChartBars({ primaryColor, accentColor, animationIntensity }: ChartBarsProps) {
  const barRefs = useRef<(THREE.Mesh | null)[]>([null, null, null, null]);
  const accentMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const progressRef = useRef(0);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }, delta) => {
    const t = clock.elapsedTime * animationIntensity;

    // Advance mount-in progress
    if (reducedMotion) {
      progressRef.current = 1; // skip the mount animation: few frames may ever be rendered
    } else if (progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + delta * 1.1);
    }

    BARS.forEach(([, fullHeight, isAccent], i) => {
      const mesh = barRefs.current[i];
      if (!mesh) return;

      // Staggered ease-out cubic per bar
      const stagger = i * 0.12;
      const rawP = Math.max(0, progressRef.current - stagger);
      const eased = 1 - Math.pow(1 - Math.min(rawP, 1), 3);

      // Idle breathing (disabled in reduced motion)
      const breathe = reducedMotion
        ? 0
        : Math.sin(t * 1.1 + i * 0.9) * 0.018 * animationIntensity;

      const scaleY = eased * (1 + breathe);
      mesh.scale.y = scaleY;
      // Keep bottom pinned to y=0
      mesh.position.y = (fullHeight / 2) * scaleY;

      // Accent bar emissive pulse
      if (isAccent && accentMatRef.current) {
        const pulse = reducedMotion
          ? 0.25
          : 0.25 + Math.sin(t * 1.8) * 0.18 * animationIntensity;
        accentMatRef.current.emissiveIntensity = pulse * eased;
      }
    });
  });

  return (
    <group>
      {BARS.map(([x, fullHeight, isAccent], i) => (
        <RoundedBox
          key={i}
          ref={(el) => { barRefs.current[i] = el as THREE.Mesh | null; }}
          args={[BAR_WIDTH, fullHeight, BAR_DEPTH]}
          radius={0.06}
          smoothness={4}
          position={[x, fullHeight / 2, 0]}
          castShadow
        >
          {isAccent ? (
            <meshStandardMaterial
              ref={accentMatRef}
              color={primaryColor}
              emissive={accentColor}
              emissiveIntensity={0.25}
              roughness={0.25}
              metalness={0.15}
            />
          ) : (
            <meshStandardMaterial
              color={primaryColor}
              roughness={0.3}
              metalness={0.1}
            />
          )}
        </RoundedBox>
      ))}

      {/* Cap dots on top of each bar — value indicator spheres */}
      {BARS.map(([x, fullHeight, isAccent], i) => (
        <mesh key={`dot-${i}`} position={[x, fullHeight + 0.12, 0]}>
          <sphereGeometry args={[0.07, 12, 12]} />
          <meshBasicMaterial
            color={isAccent ? accentColor : primaryColor}
            toneMapped={false}
          />
        </mesh>
      ))}
    </group>
  );
}

import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface PieSlicesProps {
  primaryColor: string;
  accentColor: string;
  color3: string;
  color4: string;
  animationIntensity: number;
}

const GAP = 0.038;       // radians gap between each slice
const RADIUS = 1.15;
const HEIGHT = 0.5;
const RADIAL_SEGS = 56;

// [fraction of 360°, isAccent]
const SLICE_DEF: [number, boolean][] = [
  [0.35, false],  // primary   — largest slice
  [0.25, true ],  // accent    — exploded highlight
  [0.22, false],  // color3
  [0.18, false],  // color4
];

export function PieSlices({ primaryColor, accentColor, color3, color4, animationIntensity }: PieSlicesProps) {
  const meshRefs = useRef<(THREE.Mesh | null)[]>([null, null, null, null]);
  const accentMatRef = useRef<THREE.MeshStandardMaterial>(null);
  const progressRef = useRef(0);
  const reducedMotion = useReducedMotion();

  // Pre-compute theta starts so they are stable
  const { thetaStarts, thetaLengths, centerAngles } = useMemo(() => {
    const starts: number[] = [];
    const lengths: number[] = [];
    const centers: number[] = [];
    let angle = 0;
    for (const [fraction] of SLICE_DEF) {
      const len = fraction * Math.PI * 2 - GAP;
      starts.push(angle + GAP / 2);
      lengths.push(len);
      centers.push(angle + GAP / 2 + len / 2);
      angle += fraction * Math.PI * 2;
    }
    return { thetaStarts: starts, thetaLengths: lengths, centerAngles: centers };
  }, []);

  const colors = [primaryColor, accentColor, color3, color4];

  useFrame(({ clock }, delta) => {
    if (reducedMotion) {
      progressRef.current = 1; // skip the mount animation: few frames may ever be rendered
    } else if (progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + delta * 0.85);
    }
    const t = clock.elapsedTime * animationIntensity;

    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;

      // Staggered ease-out-cubic mount
      const stagger = i * 0.14;
      const rawP = Math.max(0, progressRef.current - stagger);
      const eased = 1 - Math.pow(1 - Math.min(rawP, 1), 3);

      // Gentle idle breathing
      const breathe = reducedMotion
        ? 0
        : Math.sin(t * 1.05 + i * 1.05) * 0.016 * animationIntensity;

      mesh.scale.y = eased * (1 + breathe);

      // Accent slice emissive pulse
      if (SLICE_DEF[i][1] && accentMatRef.current) {
        const pulse = reducedMotion
          ? 0.28
          : 0.28 + Math.sin(t * 1.85) * 0.2 * animationIntensity;
        accentMatRef.current.emissiveIntensity = pulse * eased;
      }
    });
  });

  return (
    <group>
      {SLICE_DEF.map(([, isAccent], i) => {
        // Accent slice is "exploded" radially outward
        const explode = isAccent ? 0.13 : 0;
        const ex = Math.cos(centerAngles[i]) * explode;
        const ez = Math.sin(centerAngles[i]) * explode;

        return (
          <mesh
            key={i}
            ref={(el) => { meshRefs.current[i] = el as THREE.Mesh | null; }}
            position={[ex, HEIGHT / 2, ez]}
            castShadow
            receiveShadow
          >
            <cylinderGeometry
              args={[
                RADIUS, RADIUS, HEIGHT,
                RADIAL_SEGS, 1, false,
                thetaStarts[i], thetaLengths[i],
              ]}
            />
            {isAccent ? (
              <meshStandardMaterial
                ref={accentMatRef}
                color={colors[i]}
                emissive={accentColor}
                emissiveIntensity={0.28}
                roughness={0.2}
                metalness={0.15}
              />
            ) : (
              <meshStandardMaterial
                color={colors[i]}
                roughness={0.28}
                metalness={0.1}
              />
            )}
          </mesh>
        );
      })}

      {/* Cap dots — glowing spheres at the top-center of each slice */}
      {SLICE_DEF.map(([, isAccent], i) => {
        const explode = isAccent ? 0.13 : 0;
        const dotR = RADIUS * 0.62;
        const cx = Math.cos(centerAngles[i]) * (dotR + explode);
        const cz = Math.sin(centerAngles[i]) * (dotR + explode);

        return (
          <mesh key={`dot-${i}`} position={[cx, HEIGHT + 0.13, cz]}>
            <sphereGeometry args={[0.065, 12, 12]} />
            <meshBasicMaterial
              color={isAccent ? accentColor : colors[i]}
              toneMapped={false}
            />
          </mesh>
        );
      })}
    </group>
  );
}

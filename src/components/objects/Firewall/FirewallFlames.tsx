import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface FirewallFlamesProps {
  accentColor?: string;
  animationIntensity?: number;
}

const FLAME_DEFS = [
  { x: -0.72, s: 1.0,  phase: 0.0 },
  { x: -0.22, s: 1.25, phase: 1.3 },
  { x:  0.28, s: 1.05, phase: 2.6 },
  { x:  0.78, s: 0.9,  phase: 0.7 },
];

interface FlameProps {
  x: number;
  s: number;
  phase: number;
  color: string;
  animationIntensity: number;
  reducedMotion: boolean;
}

function Flame({ x, s, phase, color, animationIntensity, reducedMotion }: FlameProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.elapsedTime * animationIntensity;
    groupRef.current.scale.y = 0.85 + Math.sin(t * 3.5 + phase) * 0.15;
    groupRef.current.rotation.z = Math.sin(t * 2.2 + phase) * 0.1;
  });

  return (
    // Base position: just above wall top (y = 0.80) and slightly behind (z = -0.06)
    <group ref={groupRef} position={[x, 0.88, -0.06]} scale={[s, s, s]}>
      {/* Rounded flame base */}
      <mesh scale={[1.2, 0.8, 1.0]}>
        <sphereGeometry args={[0.12, 8, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.7}
          roughness={0.35}
          metalness={0.0}
        />
      </mesh>
      {/* Flame tip cone */}
      <mesh position={[0, 0.22, 0]}>
        <coneGeometry args={[0.12, 0.38, 8]} />
        <meshStandardMaterial
          color={color}
          emissive={color}
          emissiveIntensity={0.7}
          roughness={0.35}
          metalness={0.0}
        />
      </mesh>
    </group>
  );
}

/**
 * Four stylized 3D flame shapes rising from behind the top edge of the wall.
 * Each flame flickers independently via scale.y and rotation.z oscillation.
 */
export function FirewallFlames({
  accentColor = "#FF6B35",
  animationIntensity = 1,
}: FirewallFlamesProps) {
  const reducedMotion = useReducedMotion();

  return (
    <group>
      {FLAME_DEFS.map((f, i) => (
        <Flame
          key={i}
          x={f.x}
          s={f.s}
          phase={f.phase}
          color={accentColor}
          animationIntensity={animationIntensity}
          reducedMotion={reducedMotion}
        />
      ))}
    </group>
  );
}

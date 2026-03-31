import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface ShieldCheckmarkProps {
  color?: string;
  scale?: number;
  animationIntensity?: number;
}

/**
 * 3D High-Gloss Checkmark for the Secure Shield.
 * Appears with a satisfying embedded scale pop and gently bobs vertically.
 */
export function ShieldCheckmark({
  color = "#ffffff",
  scale = 1,
  animationIntensity = 1,
}: ShieldCheckmarkProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  // Subtle continuous bob — no entrance hide so checkmark is always visible
  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;
    groupRef.current.position.y = Math.sin(t * 1.2) * 0.008;
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0, 0]}
      scale={scale}
    >
      {/* Short leg of the checkmark */}
      <RoundedBox
        args={[0.12, 0.35, 0.08]}
        radius={0.04}
        position={[-0.15, -0.05, 0]}
        rotation={[0, 0, Math.PI / 4]}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.3}
          metalness={0.0}
          envMapIntensity={0.1} // Near-zero — prevents env map overriding black
        />
      </RoundedBox>

      {/* Long leg of the checkmark */}
      <RoundedBox
        args={[0.12, 0.7, 0.08]}
        radius={0.04}
        position={[0.15, 0.12, 0]}
        rotation={[0, 0, -Math.PI / 5]}
      >
        <meshStandardMaterial
          color={color}
          roughness={0.25}
          metalness={0.05}
          envMapIntensity={0.5}
        />
      </RoundedBox>
    </group>
  );
}

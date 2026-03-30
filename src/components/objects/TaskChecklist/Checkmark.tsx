import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface CheckmarkProps {
  color?: string;
  delay?: number;
  scale?: number;
}

/**
 * 3D Checkmark component representing task completion
 * Uses ultra-glossy materials and pop animations
 */
export function Checkmark({
  color = "#ef4444",
  delay = 0,
  scale = 1,
}: CheckmarkProps) {
  const groupRef = useRef<THREE.Group>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (!groupRef.current || reducedMotion) {
      if (groupRef.current) groupRef.current.scale.setScalar(scale);
      return;
    }
    const t = state.clock.elapsedTime - delay;

    // Animate scale up with a pop
    if (t > 0) {
      const popScale = Math.min(
        1 + Math.sin(t * 5) * 0.1 * Math.max(0, 1 - t),
        1,
      );
      groupRef.current.scale.setScalar(scale * popScale);

      // Gentle bob over time to indicate it's "placed"
      groupRef.current.position.z = Math.sin(t * 2) * 0.02;
    } else {
      groupRef.current.scale.setScalar(0.001); // Hidden before delay
    }
  });

  return (
    <group
      ref={groupRef}
      position={[0, 0, 0]}
      scale={reducedMotion ? scale : 0.001}
    >
      {/* Short leg of the checkmark (left side, going down to middle) */}
      <RoundedBox
        args={[0.1, 0.28, 0.1]}
        radius={0.05}
        position={[-0.1, -0.06, 0]}
        rotation={[0, 0, Math.PI / 4]}
      >
        <meshPhysicalMaterial
          ref={materialRef}
          color={color}
          roughness={0.1}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2.5}
          toneMapped={false}
        />
      </RoundedBox>
      {/* Long leg of the checkmark (right side, extending upwards) */}
      <RoundedBox
        args={[0.1, 0.65, 0.1]}
        radius={0.05}
        position={[0.12, 0.1, 0]}
        rotation={[0, 0, -Math.PI / 5]}
      >
        <meshPhysicalMaterial
          color={color}
          roughness={0.1}
          metalness={0.1}
          clearcoat={1}
          clearcoatRoughness={0.1}
          envMapIntensity={2.5}
          toneMapped={false}
        />
      </RoundedBox>
    </group>
  );
}

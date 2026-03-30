import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface UploadArrowProps {
  color?: string;
  animationIntensity?: number;
}

/**
 * UploadArrow
 * Asserts a strict, mathematically perfect arrow layout using prime cylinders.
 * Guaranteed to never look like a "Y".
 */
export function UploadArrow({
  color = "#38bdf8", // Vibrant pastel cyan/blue
  animationIntensity = 1,
}: UploadArrowProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;
    
    // Gentle bob effect
    groupRef.current.position.y = Math.sin(t * 2.5) * 0.15 + 0.1;
  });

  // Soft vibrant glossy material
  const arrowMaterial = new THREE.MeshStandardMaterial({
    color: color,
    roughness: 0.12,
    metalness: 0.1,
    emissive: color,
    emissiveIntensity: 0.5,
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]} scale={[1, 1, 0.35]}>
      {/* Arrow Stem (Flattened Cylinder looks like a thin lozenge pill) */}
      <mesh position={[0, -0.2, 0]} material={arrowMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[0.18, 0.18, 1.2, 32]} />
      </mesh>
      
      {/* Arrow Head (Cone, represented as top-pointed cylinder) */}
      <mesh position={[0, 0.7, 0]} material={arrowMaterial} castShadow receiveShadow>
        <cylinderGeometry args={[0.01, 0.45, 0.6, 32]} />
      </mesh>
    </group>
  );
}

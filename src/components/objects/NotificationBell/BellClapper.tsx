import { useMemo } from "react";
import * as THREE from "three";

interface BellClapperProps {
  color?: string;
  swingAngle?: number; // Pass the swing angle from the parent
}

/**
 * BellClapper: The red "tongue" of the bell.
 * Features a soft glossy material and sits at the bottom rim.
 * Strictly under 150 lines.
 */
export function BellClapper({ 
  color = "#EF4444", 
}: BellClapperProps) {
  const redMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color,
    roughness: 0.1,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 0.8,
  }), [color]);

  // The clapper is now relative to its pivot at (0,0,0)
  // The parent (index.tsx) will place this group at the bell's internal anchor point
  return (
    <group>
      {/* The Clapper Ball */}
      <mesh castShadow receiveShadow position={[0, -0.8, 0]}>
        <sphereGeometry args={[0.18, 32, 32]} />
        <meshPhysicalMaterial {...redMaterial} />
      </mesh>
      
      {/* Structural rod (rotating from its top tip at 0,0,0) */}
      <mesh position={[0, -0.4, 0]}>
        <cylinderGeometry args={[0.03, 0.03, 0.8, 8]} />
        <meshPhysicalMaterial {...redMaterial} />
      </mesh>
    </group>
  );
}

import { useMemo } from "react";
import * as THREE from "three";

interface UserAvatarProps {
  primaryColor: string;
}

/**
 * UserAvatar: Refactored with Yara's "Senior Designer" approach.
 * Uses ExtrudeGeometry for premium silhouettes and sharp bevels.
 */
export function UserAvatar({ primaryColor }: UserAvatarProps) {
  const avatarMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: primaryColor,
    roughness: 0.1,
    metalness: 0.05,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
    reflectivity: 0.8,
  }), [primaryColor]);

  const extrudeSettings = {
    steps: 1,
    depth: 0.15, // Thickness of the "die-cut" icon
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.04,
    bevelOffset: 0,
    bevelSegments: 4,
  };

  const headShape = useMemo(() => {
    const s = new THREE.Shape();
    s.absarc(0, 0, 0.35, 0, Math.PI * 2, false); 
    return s;
  }, []);

  const torsoShape = useMemo(() => {
    const s = new THREE.Shape();
    // Professional "Icon" shoulders: flat bottom, rounded top
    s.moveTo(-0.65, -0.6); 
    s.lineTo(0.65, -0.6);  
    s.lineTo(0.65, -0.3);  
    s.quadraticCurveTo(0.65, 0.05, 0, 0.05); 
    s.quadraticCurveTo(-0.65, 0.05, -0.65, -0.3);
    s.lineTo(-0.65, -0.6);
    return s;
  }, []);

  return (
    <group position={[0, 0, 0]}>
      {/* Head */}
      <mesh position={[0, 0.45, 0]} material={avatarMaterial} castShadow>
        <extrudeGeometry args={[headShape, extrudeSettings]} />
      </mesh>

      {/* Torso */}
      <mesh position={[0, 0, 0]} material={avatarMaterial} castShadow>
        <extrudeGeometry args={[torsoShape, extrudeSettings]} />
      </mesh>
    </group>
  );
}

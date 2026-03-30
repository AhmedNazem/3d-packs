import { useMemo } from "react";
import * as THREE from "three";

interface AvatarGlossyProps {
  color: string;
  position?: [number, number, number];
  scale?: number;
}

/**
 * AvatarGlossy: A high-fidelity, soft glossy avatar representing a team member.
 * Designed by Yara "Null" Okafor.
 * <150 lines rigidly maintained. Modularity prioritized.
 */
export function AvatarGlossy({
  color,
  position = [0, 0, 0],
  scale = 1.0,
}: AvatarGlossyProps) {
  // Material tuned for a "pastel, soft global-illumination" aesthetic.
  // Using meshPhysicalMaterial for transmission/roughness/clearcoat.
  const glossyMaterial = useMemo(
    () =>
      new THREE.MeshPhysicalMaterial({
        color: color,
        roughness: 0.15,
        metalness: 0.0,
        clearcoat: 1.0,
        clearcoatRoughness: 0.1,
        transmission: 0.2, // Subtle subsurface-like light penetration
        thickness: 0.5,
      }),
    [color],
  );

  const extrudeSettings = {
    steps: 1,
    depth: 0.2,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelOffset: 0,
    bevelSegments: 6, // Smooth edges
  };

  const headShape = useMemo(() => {
    const s = new THREE.Shape();
    s.absarc(0, 0, 0.35, 0, Math.PI * 2, false);
    return s;
  }, []);

  const torsoShape = useMemo(() => {
    const s = new THREE.Shape();
    // Soft, rounded shoulder profile
    s.moveTo(-0.6, -0.6);
    s.lineTo(0.6, -0.6);
    s.lineTo(0.6, -0.3);
    s.quadraticCurveTo(0.6, 0.1, 0, 0.1);
    s.quadraticCurveTo(-0.6, 0.1, -0.6, -0.3);
    s.lineTo(-0.6, -0.6);
    return s;
  }, []);

  return (
    <group position={position} scale={scale}>
      {/* Head */}
      <mesh
        position={[0, 0.5, 0]}
        material={glossyMaterial}
        castShadow
        receiveShadow
      >
        <extrudeGeometry args={[headShape, extrudeSettings]} />
      </mesh>

      {/* Torso */}
      <mesh
        position={[0, 0, 0]}
        material={glossyMaterial}
        castShadow
        receiveShadow
      >
        <extrudeGeometry args={[torsoShape, extrudeSettings]} />
      </mesh>
    </group>
  );
}

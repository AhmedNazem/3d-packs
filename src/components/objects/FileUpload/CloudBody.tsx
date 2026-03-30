import { useMemo, useRef } from "react";
import * as THREE from "three";

interface CloudBodyProps {
  color?: string;
  opacity?: number;
}

/**
 * CloudBody
 * "Die-Cut Acrylic" or "Glass Plate" flat-faced cloud icon.
 * Generated using an extruded 2D Bezier path ensuring the front/back
 * are rigidly flat while maintaining puffy cloud edge profiles.
 */
export function CloudBody({ color = "#ffffff", opacity = 1.0 }: CloudBodyProps) {
  const groupRef = useRef<THREE.Group>(null);

  // Constructing a perfect vector cloud path mathematically
  const cloudShape = useMemo(() => {
    const s = new THREE.Shape();
    // Flat bottom line
    s.moveTo(-1.2, -0.5);
    s.lineTo(1.2, -0.5);

    // Right puff (Control pt 1, Control pt 2, End pt)
    s.bezierCurveTo(1.9, -0.5, 1.9, 0.4, 1.0, 0.4);

    // Large center top puff
    s.bezierCurveTo(1.0, 1.7, -0.7, 1.7, -0.8, 0.4);

    // Left puff
    s.bezierCurveTo(-1.8, 0.4, -1.8, -0.5, -1.2, -0.5);

    return s;
  }, []);

  const extrudeSettings = useMemo(() => ({
    depth: 0.4,
    bevelEnabled: true,
    bevelSegments: 6, // Smooth edges!
    steps: 1,
    bevelSize: 0.12,
    bevelThickness: 0.12,
  }), []);

  // Clean, matte-gloss material to let shadows pronounce the 3D curves perfectly
  const cloudMaterial = new THREE.MeshPhysicalMaterial({
    color: color,
    metalness: 0.1,
    roughness: 0.25, 
    clearcoat: 0.8,
    clearcoatRoughness: 0.2,
    transparent: opacity < 1.0,
    opacity: opacity,
  });

  return (
    <group ref={groupRef} position={[0, -0.2, 0]} castShadow receiveShadow>
      <mesh material={cloudMaterial} castShadow receiveShadow position={[0, 0, -0.2]}>
        <extrudeGeometry args={[cloudShape, extrudeSettings]} />
      </mesh>
    </group>
  );
}

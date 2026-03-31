import { useMemo, useRef, useLayoutEffect } from "react";
import * as THREE from "three";

interface ShieldBodyProps {
  color?: string;
  opacity?: number;
}

/**
 * Highly glossy, rounded 3D shield primitive using ExtrudeGeometry.
 * Represents the primary body component of the Secure Shield icon.
 */
export function ShieldBody({
  color = "#cde4d6",
  opacity = 1.0,
}: ShieldBodyProps) {
  const geometryRef = useRef<THREE.ExtrudeGeometry>(null);

  // Center the geometry upon creation so it behaves like a standard primitive
  useLayoutEffect(() => {
    if (geometryRef.current) {
      geometryRef.current.center();
    }
  }, []);

  // Procedurally generated shield curve shape
  const shieldShape = useMemo(() => {
    const shape = new THREE.Shape();
    // Top center
    shape.moveTo(0, 0.45);
    // Curve to top right shoulder
    shape.bezierCurveTo(0.25, 0.45, 0.45, 0.35, 0.45, 0.15);
    // Gentle curve sweeping down to bottom tip
    shape.bezierCurveTo(0.45, -0.3, 0.2, -0.55, 0, -0.7);
    // Curve back up to left shoulder
    shape.bezierCurveTo(-0.2, -0.55, -0.45, -0.3, -0.45, 0.15);
    // Curve back to top center
    shape.bezierCurveTo(-0.45, 0.35, -0.25, 0.45, 0, 0.45);
    return shape;
  }, []);

  const extrudeSettings = useMemo(() => {
    return {
      depth: 0.15,
      bevelEnabled: true,
      bevelThickness: 0.04,
      bevelSize: 0.04,
      bevelSegments: 4,
      curveSegments: 32, // High resolution curve for smooth glossy reflections
    };
  }, []);

  const isTransparent = opacity < 1.0;

  return (
    <group>
      <mesh castShadow receiveShadow>
        <extrudeGeometry
          ref={geometryRef}
          args={[shieldShape, extrudeSettings]}
        />
        <meshStandardMaterial
          color={color}
          roughness={0.45}  // Satin — colour reads clearly
          metalness={0.0}
          envMapIntensity={0.3} // Minimal — prevents white blowout
          transparent={isTransparent}
          opacity={opacity}
        />
      </mesh>
    </group>
  );
}

import { useMemo } from "react";
import * as THREE from "three";

interface BellBodyProps {
  primaryColor?: string;
  rimColor?: string;
}

/**
 * BellBody: The main shell of the notification bell.
 * Uses LatheGeometry for the flared profile and professional rounding.
 * Strictly under 150 lines.
 */
export function BellBody({ 
  primaryColor = "#FACC15", 
  rimColor = "#EAB308" 
}: BellBodyProps) {
  const points = useMemo(() => {
    const pts = [];
    // Profile of the bell (bottom to top, excluding the thick rim)
    pts.push(new THREE.Vector2(0.65, 0.05));
    pts.push(new THREE.Vector2(0.65, 0.2));
    pts.push(new THREE.Vector2(0.55, 0.4));
    pts.push(new THREE.Vector2(0.45, 0.7));
    pts.push(new THREE.Vector2(0.3, 0.9));
    pts.push(new THREE.Vector2(0.15, 0.98));
    pts.push(new THREE.Vector2(0, 1.0));
    return pts;
  }, []);

  const yellowMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: primaryColor,
    roughness: 0.2,
    metalness: 0.1,
    clearcoat: 1.0,
    clearcoatRoughness: 0.1,
  }), [primaryColor]);

  const rimMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: rimColor,
    roughness: 0.3,
    metalness: 0.1,
  }), [rimColor]);

  const highlightMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: "#ffffff",
    transparent: true,
    opacity: 0.5,
    roughness: 0,
  }), []);

  return (
    <group>
      {/* Main Bell Body */}
      <mesh castShadow receiveShadow>
        <latheGeometry args={[points, 32]} />
        <meshPhysicalMaterial {...yellowMaterial} />
      </mesh>

      {/* Darker Rim at Base */}
      <mesh position={[0, 0, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.66, 0.06, 16, 32]} />
        <meshPhysicalMaterial {...rimMaterial} />
      </mesh>

      {/* Curved Highlight Arc (White reflection) */}
      <mesh position={[0.2, 0.6, 0.35]} rotation={[0, 0.3, 0]}>
        <tubeGeometry args={[new THREE.CatmullRomCurve3(
          new THREE.EllipseCurve(0, 0, 0.15, 0.25, 0.5, 1.0, false).getPoints(20).map(p => new THREE.Vector3(p.x, p.y, 0))
        ), 20, 0.015, 8, false]} />
        <meshPhysicalMaterial {...highlightMaterial} />
      </mesh>
    </group>
  );
}

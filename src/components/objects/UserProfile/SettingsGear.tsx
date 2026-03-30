import { useMemo } from "react";
import * as THREE from "three";

interface SettingsGearProps {
  accentColor: string;
}

/**
 * SettingsGear: Redesigned for a bolder, more professional SaaS look.
 * Simplified to 6 teeth for clean readability and premium geometry.
 */
export function SettingsGear({ accentColor }: SettingsGearProps) {
  const gearMaterial = useMemo(() => new THREE.MeshPhysicalMaterial({
    color: accentColor,
    roughness: 0.2,
    metalness: 0.8,
    clearcoat: 1.0,
    envMapIntensity: 1,
  }), [accentColor]);

  // Simplified: 6 bold teeth
  const teethCount = 6;
  const radius = 0.25;

  return (
    <group scale={1.3}>
      {/* Central Ring */}
      <mesh castShadow receiveShadow>
        <cylinderGeometry args={[0.2, 0.2, 0.18, 32]} />
        <primitive object={gearMaterial} attach="material" />
      </mesh>

      {/* Teeth */}
      {Array.from({ length: teethCount }).map((_, i) => {
        const angle = (i / teethCount) * Math.PI * 2;
        return (
          <mesh 
            key={i} 
            position={[Math.cos(angle) * radius, 0, Math.sin(angle) * radius]}
            rotation={[0, -angle, 0]}
            castShadow
          >
            <boxGeometry args={[0.15, 0.14, 0.12]} /* Wider/Bolder teeth */ />
            <primitive object={gearMaterial} attach="material" />
          </mesh>
        );
      })}

      {/* Internal Cutout (Visual Highlight) */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.1, 0.1, 0.2, 16]} />
        <meshStandardMaterial color="#1e293b" roughness={0.4} />
      </mesh>
    </group>
  );
}

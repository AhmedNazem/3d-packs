import React from "react";
import * as THREE from "three";

interface MicProfessionalHeadProps {
  primaryColor: string;
  accentColor: string;
  micBaseRef: React.RefObject<THREE.Mesh | null>;
}

export function MicProfessionalHead({
  primaryColor,
  accentColor,
  micBaseRef,
}: MicProfessionalHeadProps) {
  return (
    <group position={[0, 0.45, 0]}>
      {/* 1. Glossy Base Body */}
      <mesh ref={micBaseRef}>
        <cylinderGeometry args={[0.3, 0.3, 0.5, 32]} />
        <meshPhysicalMaterial
          color={primaryColor}
          emissive={primaryColor}
          emissiveIntensity={1}
          roughness={0.1}
          metalness={0.3}
          clearcoat={1}
          clearcoatRoughness={0.1}
        />
      </mesh>

      {/* 2. Chrome Center Rim */}
      <mesh position={[0, 0.25, 0]}>
        <torusGeometry args={[0.31, 0.03, 16, 64]} />
        <meshPhysicalMaterial color="#cbd5e1" metalness={0.9} roughness={0.1} />
      </mesh>

      {/* 3. High-Detail Grill */}
      <group position={[0, 0.3, 0]}>
        <mesh>
          <capsuleGeometry args={[0.3, 0.4, 32, 32]} />
          <meshPhysicalMaterial
            color="#ffffff"
            roughness={0.1}
            metalness={0.4}
            transparent
            opacity={0.3}
            wireframe
          />
        </mesh>
        <mesh scale={[0.98, 0.98, 0.98]}>
          <capsuleGeometry args={[0.3, 0.4, 32, 32]} />
          <meshStandardMaterial color="#000000" roughness={0.8} transparent opacity={0.7} wireframe />
        </mesh>
        <mesh scale={[0.9, 0.9, 0.9]}>
          <capsuleGeometry args={[0.3, 0.4, 32, 32]} />
          <meshStandardMaterial color="#111827" roughness={0.9} />
        </mesh>
      </group>

      {/* 4. Active Listening LED */}
      <mesh position={[0, -0.15, 0.31]}>
        <sphereGeometry args={[0.035, 16, 16]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={12} toneMapped={false} />
      </mesh>
    </group>
  );
}

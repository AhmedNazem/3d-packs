import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MLHubCoreProps {
  primaryColor: string;
  accentColor: string;
  isSelected?: boolean;
}

/**
 * ML Hub Core: The central intelligence unit with a faceted data terrain.
 */
export function MLHubCore({ primaryColor, accentColor, isSelected }: MLHubCoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
        meshRef.current.rotation.y = t * 0.4;
        meshRef.current.position.y = Math.sin(t * 1.5) * 0.05;
    }
    if (glowRef.current) {
        glowRef.current.scale.setScalar(1 + Math.sin(t * 2.0) * 0.05);
    }
  });

  return (
    <group>
      {/* 1. Base Platform - Glowing Energy Plate */}
      <mesh position={[0, -0.1, 0]}>
        <cylinderGeometry args={[0.55, 0.6, 0.05, 32]} />
        <meshStandardMaterial 
          color="#0f172a" 
          roughness={0.1} 
          metalness={0.9} 
          emissive={primaryColor}
          emissiveIntensity={0.5}
        />
      </mesh>

      {/* 2. Intelligence Unit - Faceted Data Terrain (Crystal Mountain) */}
      <mesh ref={meshRef} position={[0, 0.15, 0]}>
        <icosahedronGeometry args={[0.35, 1]} />
        <meshStandardMaterial 
          color={isSelected ? accentColor : primaryColor}
          emissive={isSelected ? accentColor : primaryColor}
          emissiveIntensity={isSelected ? 4 : 2}
          flatShading
          roughness={0}
          metalness={1}
          toneMapped={false}
        />
      </mesh>

      {/* 2.1 Data Mesh Overlay (Wireframe Glow) */}
      <mesh position={[0, 0.15, 0]}>
        <icosahedronGeometry args={[0.36, 1]} />
        <meshBasicMaterial 
          color={accentColor} 
          wireframe 
          transparent 
          opacity={0.2} 
          toneMapped={false} 
        />
      </mesh>

      {/* 3. Volumetric Glow Field */}
      <mesh ref={glowRef} position={[0, 0.1, 0]}>
        <sphereGeometry args={[0.45, 16, 16]} />
        <meshBasicMaterial 
          color={primaryColor} 
          transparent 
          opacity={0.1} 
          toneMapped={false} 
        />
      </mesh>

      {/* 4. Peripheral Interactive Ring */}
      <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.05, 0]}>
        <torusGeometry args={[0.65, 0.015, 16, 64]} />
        <meshBasicMaterial 
          color={accentColor} 
          toneMapped={false} 
          opacity={isSelected ? 1.0 : 0.4} 
          transparent 
        />
      </mesh>
    </group>
  );
}

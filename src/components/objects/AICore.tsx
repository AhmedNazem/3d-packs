import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Sphere } from '@react-three/drei';

interface AICoreProps {
  accentColor: string;
  animationIntensity?: number;
}

/**
 * AICore: The internal glowing heart of the AI Cloud.
 * Features pulsing emissive materials and subtle rotation.
 */
export function AICore({ accentColor, animationIntensity = 1 }: AICoreProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;
    
    // Core Pulse Effect
    const pulse = (Math.sin(t * 3.5) + 1) * 0.5;
    const mat = meshRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = 2 + pulse * 6;
    meshRef.current.scale.setScalar(0.4 + pulse * 0.05);
    
    // Rotation
    meshRef.current.rotation.y = t * 0.8;
    meshRef.current.rotation.z = t * 0.5;
  });

  return (
    <group position={[0, 0.1, 0]}>
      <Sphere ref={meshRef} args={[1, 32, 32]} scale={0.4}>
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={4}
          roughness={0.1}
          metalness={0.8}
        />
      </Sphere>
      
      {/* Dynamic technical rings for enhanced detail */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.55, 0.025, 16, 64]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={3} />
      </mesh>
      
      <group rotation={[Math.PI / 4, Math.PI / 4, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.62, 0.015, 16, 64]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2} transparent opacity={0.6} />
        </mesh>
      </group>
      
      <group rotation={[Math.PI / 2, -Math.PI / 4, Math.PI / 2]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.7, 0.01, 16, 64]} />
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={1} transparent opacity={0.4} />
        </mesh>
      </group>
    </group>
  );
}

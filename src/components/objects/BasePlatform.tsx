import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../hooks/useReducedMotion';

interface BasePlatformProps {
  primaryColor: string;
  accentColor: string;
  animationIntensity?: number;
}

/** 
 * Reusable Icon Pedestal & Rotating Rings 
 * Standardized across the icon library for production-grade modularity.
 */
export function BasePlatform({ 
  primaryColor, 
  accentColor, 
  animationIntensity = 1 
}: BasePlatformProps) {
  const ringRef1 = useRef<THREE.Mesh>(null);
  const ringRef2 = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime * animationIntensity;
    
    // Animate rings
    if (ringRef1.current) ringRef1.current.rotation.z = t * 0.5;
    if (ringRef2.current) ringRef2.current.rotation.z = -t * 0.3;
  });

  return (
    <group position={[0, -1.2, 0]}>
      {/* Core Pedestal - Glossy Base */}
      <mesh receiveShadow position={[0, -0.05, 0]}>
        <cylinderGeometry args={[1.0, 1.2, 0.1, 32]} />
        <meshStandardMaterial 
          color="#0b1120" 
          roughness={0.4} 
          metalness={0.7} 
        />
      </mesh>

      {/* Glowing Rim Cap */}
      <mesh position={[0, 0, 0]}>
        <cylinderGeometry args={[1.01, 1.01, 0.02, 32]} />
        <meshBasicMaterial color={primaryColor} toneMapped={false} />
      </mesh>

      {/* Inner Counter-Rotating Ring */}
      <mesh 
        ref={ringRef1} 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.1, 0]}
      >
        <torusGeometry args={[1.3, 0.015, 16, 64]} />
        <meshBasicMaterial color={accentColor} toneMapped={false} />
      </mesh>

      {/* Outer Counter-Rotating Ring */}
      <mesh 
        ref={ringRef2} 
        rotation={[-Math.PI / 2, 0, 0]} 
        position={[0, 0.05, 0]}
      >
        <torusGeometry args={[1.5, 0.005, 16, 64]} />
        <meshBasicMaterial 
          color={primaryColor} 
          toneMapped={false} 
          opacity={0.5} 
          transparent 
        />
      </mesh>
    </group>
  );
}

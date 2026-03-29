import React, { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox, Sphere } from '@react-three/drei';
import * as THREE from 'three';
import type { IconProps } from '../../types/icon';

export function Icon01_AIChatbot({
  primaryColor = '#0ea5e9',
  accentColor = '#d946ef',
  scale = 1,
  animationIntensity = 1
}: IconProps) {
  const innerGlow = useRef<THREE.MeshPhysicalMaterial>(null);

  // Pulse the glowing eyes dynamically
  useFrame((state) => {
    if (innerGlow.current) {
      innerGlow.current.emissiveIntensity = 2 + Math.sin(state.clock.elapsedTime * 3 * animationIntensity) * 1.5;
    }
  });

  return (
    <group position={[0, -0.2 * scale, 0]} scale={scale}>
      {/* Outer Shell - Glossy Plastic Speech Bubble */}
      <RoundedBox args={[1.8, 1.4, 1.2]} radius={0.4} smoothness={12} castShadow receiveShadow>
        <meshStandardMaterial color={primaryColor} roughness={0.15} metalness={0.1} />
      </RoundedBox>

      {/* Speech Bubble "Tail" */}
      <group position={[-0.4, -0.75, 0]} rotation={[0, 0, Math.PI / 4]}>
        <RoundedBox args={[0.5, 0.5, 0.8]} radius={0.1} smoothness={4} castShadow>
          <meshStandardMaterial color={primaryColor} roughness={0.15} metalness={0.1} />
        </RoundedBox>
      </group>

      {/* Faceplate Inset - Dark Glass Screen */}
      <RoundedBox args={[1.4, 0.8, 1.25]} position={[0, 0.1, 0.05]} radius={0.2} smoothness={8}>
        <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.9} />
      </RoundedBox>

      {/* Robot Eye 1 (Left) */}
      <Sphere args={[0.12, 32, 32]} position={[-0.3, 0.1, 0.7]}>
        <meshPhysicalMaterial 
          ref={innerGlow}
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={3}
          toneMapped={false} // Crucial for Bloom to work properly
        />
      </Sphere>

      {/* Robot Eye 2 (Right) */}
      <Sphere args={[0.12, 32, 32]} position={[0.3, 0.1, 0.7]}>
        <meshPhysicalMaterial 
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={3}
          toneMapped={false}
        />
      </Sphere>
      
      {/* Tiny decorative glowing node on the forehead */}
      <Sphere args={[0.04, 16, 16]} position={[0, 0.35, 0.7]}>
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2} toneMapped={false} />
      </Sphere>
    </group>
  );
}

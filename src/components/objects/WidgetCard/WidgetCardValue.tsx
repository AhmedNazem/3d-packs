import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { Float, RoundedBox } from '@react-three/drei';
import type { IconProps } from '../../../types/icon';

/**
 * WidgetCardValue: A 3D pulsing value badge for the Widget Card.
 * Features a glowing ring and a "pill" background.
 * Material: Emissive glowing pastel for the active state.
 */
export function WidgetCardValue({ primaryColor = "#60a5fa", animationIntensity = 1 }: Partial<IconProps>) {
  const badgeRef = useRef<THREE.Group>(null);
  const glowRef = useRef<THREE.PointLight>(null);

  useFrame((state) => {
    if (animationIntensity === 0) return;
    const time = state.clock.getElapsedTime();
    
    // Smooth floating and pulsing for the whole badge
    const pulse = 1 + Math.sin(time * 2.5) * 0.03 * animationIntensity;
    if (badgeRef.current) {
      badgeRef.current.scale.set(pulse, pulse, pulse);
      badgeRef.current.position.y = 0.5 + Math.sin(time * 1.5) * 0.02 * animationIntensity;
    }
    if (glowRef.current) {
      glowRef.current.intensity = (2 + Math.sin(time * 5)) * animationIntensity;
    }
  });

  return (
    <group position={[0.65, 0.5, 0.12]} ref={badgeRef}>
      <Float speed={2.5} rotationIntensity={0.2} floatIntensity={0.3}>
        {/* Capsule Badge Background */}
        <RoundedBox args={[0.6, 0.3, 0.05]} radius={0.1} smoothness={4}>
          <meshPhysicalMaterial 
            color={primaryColor} 
            transmission={0.4}
            thickness={0.5}
            roughness={0.1}
            transparent
            opacity={0.7}
          />
        </RoundedBox>

        {/* Glowing Indicator (The "Value" represented geometrically) */}
        <mesh position={[-0.15, 0, 0.03]}>
          <torusGeometry args={[0.07, 0.015, 16, 32]} />
          <meshStandardMaterial 
            color={primaryColor} 
            emissive={primaryColor} 
            emissiveIntensity={3} 
            toneMapped={false}
          />
        </mesh>

        {/* Small "Up" arrow or indicator dot */}
        <mesh position={[0.15, 0, 0.03]}>
          <sphereGeometry args={[0.035, 16, 16]} />
          <meshStandardMaterial 
            color="#4ade80" 
            emissive="#4ade80" 
            emissiveIntensity={2} 
            toneMapped={false}
          />
        </mesh>

        {/* Glow Light */}
        <pointLight 
          ref={glowRef} 
          color={primaryColor} 
          distance={0.8} 
          intensity={2} 
        />
      </Float>
    </group>
  );
}

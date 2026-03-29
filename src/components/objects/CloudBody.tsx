import { useRef } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';

interface CloudBodyProps {
  primaryColor: string;
}

/**
 * CloudBody: A soft, rounded cloud shape using merged geometries.
 * Uses MeshPhysicalMaterial for a frosted, glossy plastic look.
 */
export function CloudBody({ primaryColor }: CloudBodyProps) {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!groupRef.current) return;
    const t = state.clock.elapsedTime;
    // Gentle internal breathing/scaling
    groupRef.current.scale.setScalar(1 + Math.sin(t * 0.5) * 0.02);
  });

  return (
    <group ref={groupRef}>
      {/* Central main body */}
      <RoundedBox args={[2.0, 1.0, 1.4]} radius={0.4} smoothness={4} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={primaryColor}
          roughness={0.12}
          metalness={0.05}
          transmission={0.45}
          thickness={0.6}
          ior={1.45}
          opacity={0.8}
          transparent
        />
      </RoundedBox>

      {/* Primary Bubbles */}
      <RoundedBox args={[1.0, 0.9, 1.0]} radius={0.35} smoothness={4} position={[-0.9, 0.1, 0.1]} castShadow>
        <meshPhysicalMaterial color={primaryColor} roughness={0.12} transmission={0.45} opacity={0.8} transparent />
      </RoundedBox>
      <RoundedBox args={[1.1, 1.0, 1.1]} radius={0.4} smoothness={4} position={[0.8, 0.2, 0.2]} castShadow>
        <meshPhysicalMaterial color={primaryColor} roughness={0.12} transmission={0.45} opacity={0.8} transparent />
      </RoundedBox>
      <RoundedBox args={[0.9, 0.8, 0.9]} radius={0.3} smoothness={4} position={[0, 0.3, -0.6]} castShadow>
        <meshPhysicalMaterial color={primaryColor} roughness={0.12} transmission={0.45} opacity={0.8} transparent />
      </RoundedBox>
      <RoundedBox args={[1.0, 0.9, 1.0]} radius={0.35} smoothness={4} position={[0.1, -0.2, 0.5]} castShadow>
        <meshPhysicalMaterial color={primaryColor} roughness={0.12} transmission={0.45} opacity={0.8} transparent />
      </RoundedBox>

      {/* Secondary Detail Bubbles */}
      <RoundedBox args={[0.6, 0.5, 0.6]} radius={0.25} smoothness={4} position={[-1.2, -0.2, -0.2]} castShadow>
        <meshPhysicalMaterial color={primaryColor} roughness={0.12} transmission={0.45} opacity={0.8} transparent />
      </RoundedBox>
      <RoundedBox args={[0.5, 0.4, 0.5]} radius={0.2} smoothness={4} position={[1.1, -0.1, -0.3]} castShadow>
        <meshPhysicalMaterial color={primaryColor} roughness={0.12} transmission={0.45} opacity={0.8} transparent />
      </RoundedBox>
      <RoundedBox args={[0.7, 0.6, 0.7]} radius={0.3} smoothness={4} position={[-0.4, 0.4, 0.4]} castShadow>
        <meshPhysicalMaterial color={primaryColor} roughness={0.12} transmission={0.45} opacity={0.8} transparent />
      </RoundedBox>
      <RoundedBox args={[0.6, 0.5, 0.6]} radius={0.25} smoothness={4} position={[0.5, 0.4, -0.3]} castShadow>
        <meshPhysicalMaterial color={primaryColor} roughness={0.12} transmission={0.45} opacity={0.8} transparent />
      </RoundedBox>
      <RoundedBox args={[0.4, 0.3, 0.4]} radius={0.15} smoothness={4} position={[0, -0.4, -0.4]} castShadow>
        <meshPhysicalMaterial color={primaryColor} roughness={0.12} transmission={0.45} opacity={0.8} transparent />
      </RoundedBox>
    </group>
  );
}

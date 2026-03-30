import { useRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

interface DashboardPanelProps {
  primaryColor: string;
}

/**
 * The main panel/screen base for the Analytics Dashboard icon.
 * Features rounded edges and a soft glossy material.
 */
export function DashboardPanel({ primaryColor }: DashboardPanelProps) {
  const meshRef = useRef<THREE.Mesh>(null);

  return (
    <group>
      {/* Outer Glow / Shadow layer for depth */}
      <mesh position={[0, 0, -0.05]}>
        <planeGeometry args={[2.5, 2]} />
        <meshBasicMaterial 
          color={primaryColor} 
          transparent 
          opacity={0.1} 
          side={THREE.DoubleSide} 
        />
      </mesh>

      {/* Main Glassy Dashboard Plate */}
      <RoundedBox
        ref={meshRef}
        args={[2, 1.8, 0.1]} // Width, Height, Depth
        radius={0.15} // Border radius
        smoothness={10} // Subdivisions
      >
        <meshStandardMaterial
          color="#f8fafc"
          roughness={0.15}
          metalness={0.1}
          transparent
          opacity={0.9}
          envMapIntensity={0.5}
        />
      </RoundedBox>

      {/* Inner "Screen" area with primary color tint */}
      <RoundedBox
        args={[1.8, 1.6, 0.05]}
        radius={0.1}
        position={[0, 0, 0.04]}
      >
        <meshStandardMaterial
          color={primaryColor}
          opacity={0.15}
          transparent
          roughness={0.1}
          metalness={0.1}
        />
      </RoundedBox>
    </group>
  );
}

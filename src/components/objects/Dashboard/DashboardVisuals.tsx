import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

interface DashboardVisualsProps {
  primaryColor: string;
  accentColor: string;
  animationIntensity?: number;
}

/**
 * UI details and a small pie chart for the dashboard.
 * Keeps main scene modular.
 */
export function DashboardVisuals({
  primaryColor,
  accentColor,
  animationIntensity = 1
}: DashboardVisualsProps) {
  const pieRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (reducedMotion || !pieRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;
    pieRef.current.rotation.z = Math.sin(t * 0.5) * 0.2;
  });

  return (
    <group position={[0, 0, 0.1]}>
      {/* UI Pill Shapes (Header elements) */}
      <group position={[-0.5, 0.7, 0]}>
        <RoundedBox args={[0.3, 0.08, 0.02]} radius={0.04}>
          <meshStandardMaterial color="#ffffff" opacity={0.6} transparent />
        </RoundedBox>
        <RoundedBox args={[0.15, 0.08, 0.02]} radius={0.04} position={[0.25, 0, 0]}>
          <meshStandardMaterial color={accentColor} />
        </RoundedBox>
      </group>

      {/* Floating Data Dots for depth */}
      {[...Array(4)].map((_, i) => (
        <mesh key={i} position={[(i - 1.5) * 0.4, -0.6, 0.05]}>
          <sphereGeometry args={[0.03, 16, 16]} />
          <meshStandardMaterial color={primaryColor} />
        </mesh>
      ))}

      {/* Small Donut/Pie Chart */}
      <group ref={pieRef} position={[-0.6, -0.2, 0]}>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.2, 0.08, 16, 64]} />
          <meshStandardMaterial 
            color={accentColor} 
            roughness={0.1} 
            metalness={0.2} 
            transparent 
            opacity={0.8} 
          />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[0.12, 0.04, 16, 64]} />
          <meshStandardMaterial 
            color="#ffffff" 
            roughness={0.05} 
            metalness={0.3} 
          />
        </mesh>
      </group>
    </group>
  );
}

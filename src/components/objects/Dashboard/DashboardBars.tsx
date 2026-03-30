import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

interface DashboardBarsProps {
  primaryColor: string;
  accentColor: string;
  animationIntensity?: number;
}

/** 
 * Modular bar chart component for the dashboard.
 * Animated heights and smooth rounded corners.
 */
export function DashboardBars({
  accentColor,
  animationIntensity = 1
}: DashboardBarsProps) {
  // Individual ref declarations to satisfy Rules of Hooks strictly
  const barRef0 = useRef<THREE.Group>(null);
  const barRef1 = useRef<THREE.Group>(null);
  const barRef2 = useRef<THREE.Group>(null);
  const barsRef = [barRef0, barRef1, barRef2];
  
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime * animationIntensity;
    
    // Smooth pulsing heights for the bars
    barsRef.forEach((ref, index) => {
      if (!ref.current) return;
      const offset = index * 0.5;
      const scaleY = 1 + Math.sin(t * 1.5 + offset) * 0.2;
      ref.current.scale.y = scaleY;
      // Adjust position so it scales from the bottom
      ref.current.position.y = (scaleY * 0.5) - 0.5; 
    });
  });

  const barData = [
    { height: 1.0, x: -0.4, color: accentColor },
    { height: 1.4, x: 0, color: "#f1f5f9" },
    { height: 0.8, x: 0.4, color: accentColor }
  ];

  return (
    <group position={[0.4, -0.2, 0.08]}>
      {barData.map((bar, i) => (
        <group key={i} ref={barsRef[i]} position={[bar.x, 0, 0]}>
          <RoundedBox
            args={[0.2, bar.height, 0.1]}
            radius={0.08}
            smoothness={8}
          >
            <meshStandardMaterial 
              color={bar.color} 
              roughness={0.1} 
              metalness={0.2} 
              transparent
              opacity={0.9}
            />
          </RoundedBox>
        </group>
      ))}
    </group>
  );
}

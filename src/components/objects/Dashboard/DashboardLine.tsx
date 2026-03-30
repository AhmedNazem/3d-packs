import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { useReducedMotion } from '../../../hooks/useReducedMotion';

interface DashboardLineProps {
  accentColor: string;
  animationIntensity?: number;
}

/**
 * Animated 3D line graph component for the dashboard.
 * Uses TubeGeometry for volume and adds glowing nodes.
 */
export function DashboardLine({
  accentColor,
  animationIntensity = 1
}: DashboardLineProps) {
  const dotsRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  const points = useMemo(() => [
    new THREE.Vector3(-0.8, -0.2, 0),
    new THREE.Vector3(-0.4, 0.2, 0),
    new THREE.Vector3(0, -0.1, 0),
    new THREE.Vector3(0.4, 0.5, 0),
    new THREE.Vector3(0.8, 0.3, 0)
  ], []);

  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);

  useFrame((state) => {
    if (reducedMotion || !dotsRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;
    
    // Subtle pulsing for the nodes
    dotsRef.current.children.forEach((dot, i) => {
      const s = 1 + Math.sin(t * 2 + i) * 0.15;
      dot.scale.set(s, s, s);
    });
  });

  return (
    <group position={[-0.4, 0.4, 0.1]}>
      {/* The 3D Tube Line */}
      <mesh>
        <tubeGeometry args={[curve, 64, 0.02, 8, false]} />
        <meshStandardMaterial 
          color={accentColor} 
          roughness={0.1} 
          metalness={0.5} 
          emissive={accentColor}
          emissiveIntensity={0.2}
        />
      </mesh>

      {/* Vertex Nodes (Dots) */}
      <group ref={dotsRef}>
        {points.map((p, i) => (
          <mesh key={i} position={p}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshStandardMaterial 
              color="#ffffff" 
              emissive="#ffffff"
              emissiveIntensity={1}
            />
          </mesh>
        ))}
      </group>
    </group>
  );
}

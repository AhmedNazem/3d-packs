import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

/**
 * SoundWaves: Concentric pulsing arcs around the bell.
 * Each arc is a segment of a Torus.
 * Strictly under 150 lines.
 */
export function SoundWave({ delay = 0, scaleBase = 0.5, color = "#CBD5E1" }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const materialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  useFrame((state) => {
    const time = (state.clock.elapsedTime + delay) % 2.5; 
    const scale = scaleBase + time * 0.5;
    const opacity = Math.max(0, (1 - (time / 2.5)) * 0.6);

    if (meshRef.current) {
      meshRef.current.scale.set(scale, scale, scale);
    }
    if (materialRef.current) {
      materialRef.current.opacity = opacity;
    }
  });

  return (
    <mesh ref={meshRef} position={[0, 0.4, 0]} rotation={[Math.PI / 2, 0, 0]}>
      <torusGeometry args={[1.2, 0.03, 12, 64]} />
      <meshPhysicalMaterial 
        ref={materialRef}
        color={color} 
        transparent 
        roughness={0.1}
      />
    </mesh>
  );
}

export function SoundWaves({ color = "#CBD5E1" }: { color?: string }) {
  return (
    <group>
      <SoundWave delay={0} scaleBase={0.4} color={color} />
      <SoundWave delay={0.8} scaleBase={0.4} color={color} />
      <SoundWave delay={1.6} scaleBase={0.4} color={color} />
    </group>
  );
}

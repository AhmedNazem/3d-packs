import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface SliderBarProps {
  position: [number, number, number];
  color?: string;
  intensity?: number;
  offset?: number;
}

/**
 * SliderBar - Expert level interactive slider mechanism.
 * Features dual-rail geometry, local point lighting, and inertia-driven tilt.
 */
export function SliderBar({
  position,
  color = "#60a5fa",
  intensity = 1,
  offset = 0,
}: SliderBarProps) {
  const handleRef = useRef<THREE.Group>(null);
  const lightRef = useRef<THREE.PointLight>(null);
  const trackHeight = 1.4;
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (reducedMotion || !handleRef.current) return;
    const time = state.clock.elapsedTime * intensity + offset;
    
    // Non-linear organic vertical movement
    const prevY = handleRef.current.position.y;
    const yPos = Math.sin(time * 0.7) * 0.45;
    handleRef.current.position.y = yPos;

    // Physical inertia: subtle tilt and horizontal "vibration" based on vertical speed
    const velocity = (yPos - prevY) * 10;
    handleRef.current.rotation.x = velocity * 0.15; // Pivot tilt
    handleRef.current.rotation.z = Math.cos(time * 12) * 0.02 * Math.abs(velocity); // Micro-vibration

    // Light Pulse
    if (lightRef.current) {
      lightRef.current.intensity = 1.5 + Math.abs(velocity) * 2;
    }
  });

  return (
    <group position={position}>
      {/* Dual Professional Rails */}
      <mesh position={[-0.05, 0, 0]}>
        <cylinderGeometry args={[0.015, 0.015, trackHeight, 16]} />
        <meshStandardMaterial color="#64748b" metalness={1} roughness={0.05} />
      </mesh>
      <mesh position={[0.05, 0, 0]}>
        <cylinderGeometry args={[0.015, 0.015, trackHeight, 16]} />
        <meshStandardMaterial color="#64748b" metalness={1} roughness={0.05} />
      </mesh>

      {/* Main Handle Assembly */}
      <group ref={handleRef}>
        {/* Localized Lighting for specialized depth */}
        <pointLight ref={lightRef} intensity={2} distance={1.2} color={color} position={[0, 0, 0.1]} />

        {/* Dual Material Handle Structure */}
        <group scale={1.1}>
          {/* Internal Glow Core */}
          <RoundedBox args={[0.35, 0.14, 0.25]} radius={0.04} smoothness={4}>
            <meshPhysicalMaterial
              color={color}
              emissive={color}
              emissiveIntensity={0.6}
              roughness={0.1}
              metalness={0.8}
              clearcoat={1}
            />
          </RoundedBox>
          
          {/* Satin Grip Overlay */}
          <RoundedBox args={[0.42, 0.1, 0.15]} radius={0.02} smoothness={4} position={[0, 0, 0.08]}>
            <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.3} />
          </RoundedBox>
        </group>
      </group>

      {/* Numerical Reference Marks (Ticks) */}
      {[...Array(5)].map((_, i) => (
        <mesh key={i} position={[0.2, (i - 2) * 0.3, 0]}>
          <boxGeometry args={[0.06, 0.005, 0.02]} />
          <meshBasicMaterial color="#94a3b8" opacity={0.4} transparent />
        </mesh>
      ))}
    </group>
  );
}

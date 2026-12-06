import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";

interface ControlBaseProps {
  color?: string;
  width?: number;
  height?: number;
  depth?: number;
}

function ScrewHead({ position }: { position: [number, number, number] }) {
  return (
    <mesh position={position} rotation={[Math.PI / 2, 0, 0]}>
      <cylinderGeometry args={[0.04, 0.04, 0.02, 16]} />
      <meshStandardMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
    </mesh>
  );
}

/**
 * ControlBase - Professional grade mechanical platform.
 * Features recessed tracks, mounting screws, and pulsing LED status.
 */
export function ControlBase({
  color = "#f8fafc",
  width = 2.6,
  height = 0.25,
  depth = 2.0,
}: ControlBaseProps) {
  const ledRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!ledRef.current) return;
    // Tiny pulsing status LED
    const pulse = (Math.sin(state.clock.elapsedTime * 4) + 1) * 0.5;
    const mat = ledRef.current.material as THREE.MeshStandardMaterial;
    mat.emissiveIntensity = 1 + pulse * 4;
  });

  return (
    <group position={[0, -1.0, 0]}>
      {/* Main Body - Premium Satin Finish */}
      <RoundedBox args={[width, height, depth]} radius={0.12} smoothness={8} castShadow receiveShadow>
        <meshPhysicalMaterial
          color={color}
          roughness={0.4}
          metalness={0.2}
          clearcoat={1.0}
          clearcoatRoughness={0.1}
          reflectivity={0.8}
        />
      </RoundedBox>

      {/* Recessed Track Channels (simulated depth) */}
      {[-0.8, 0, 0.8].map((x, i) => (
        <group key={i} position={[x, height / 2 + 0.01, 0]}>
          <RoundedBox args={[0.15, 0.04, depth - 0.4]} radius={0.04} smoothness={4}>
            <meshStandardMaterial color="#cbd5e1" roughness={0.6} />
          </RoundedBox>
          {/* Internal shadow line for track depth */}
          <mesh position={[0, -0.01, 0]}>
            <boxGeometry args={[0.06, 0.01, depth - 0.5]} />
            <meshStandardMaterial color="#94a3b8" />
          </mesh>
        </group>
      ))}

      {/* Mounting Screws for technical detail */}
      <ScrewHead position={[width / 2 - 0.15, height / 2, depth / 2 - 0.15]} />
      <ScrewHead position={[-width / 2 + 0.15, height / 2, depth / 2 - 0.15]} />
      <ScrewHead position={[width / 2 - 0.15, height / 2, -depth / 2 + 0.15]} />
      <ScrewHead position={[-width / 2 + 0.15, height / 2, -depth / 2 + 0.15]} />

      {/* Front Edge Status LED */}
      <mesh ref={ledRef} position={[width / 2 - 0.4, 0, depth / 2 + 0.01]} rotation={[-Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.02, 0.02, 0.02, 16]} />
        <meshStandardMaterial color="#22c55e" emissive="#22c55e" emissiveIntensity={2} />
      </mesh>
    </group>
  );
}

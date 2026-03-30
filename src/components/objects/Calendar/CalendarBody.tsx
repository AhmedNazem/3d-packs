import { useRef } from "react";
import * as THREE from "three";
import { RoundedBox, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

interface CalendarBodyProps {
  primaryColor: string;
  accentColor?: string;
  animationIntensity?: number;
}

export function CalendarBody({
  primaryColor,
  animationIntensity = 1,
}: CalendarBodyProps) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!meshRef.current) return;
    const t = state.clock.getElapsedTime();
    const breathing = 1 + Math.sin(t * 2) * 0.015 * animationIntensity;
    meshRef.current.scale.setScalar(breathing);
  });

  return (
    <group ref={meshRef}>
      {/* Main Pages (Stacked white look) */}
      <RoundedBox
        args={[2.2, 2.6, 0.15]}
        radius={0.1}
        smoothness={4}
        position={[0, -0.1, -0.05]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color="#f1f5f9"
          roughness={0.3}
          metalness={0.1}
          clearcoat={0.2}
          clearcoatRoughness={0.3}
        />
      </RoundedBox>
      <RoundedBox
        args={[2.24, 2.64, 0.05]}
        radius={0.1}
        smoothness={4}
        position={[0, -0.12, -0.15]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color="#e2e8f0" roughness={0.5} />
      </RoundedBox>

      {/* Top Header / Binding Wrap */}
      <RoundedBox
        args={[2.24, 0.7, 0.25]}
        radius={0.12}
        smoothness={4}
        position={[0, 0.9, 0]}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={primaryColor}
          roughness={0.2}
          metalness={0.1}
          emissive={primaryColor}
          emissiveIntensity={0.1}
          clearcoat={0.5}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>

      {/* Header Text */}
      <Text
        position={[0, 0.88, 0.14]}
        fontSize={0.26}
        color="#ffffff"
        anchorX="center"
        anchorY="middle"
        letterSpacing={0.1}
      >
        {`${new Date().toLocaleString("default", { month: "long" }).toUpperCase()} ${new Date().getFullYear()}`}
      </Text>

      {/* 2 Heavy Binder Rings */}
      {[-0.5, 0.5].map((x, i) => (
        <group key={i} position={[x, 1.35, 0.0]}>
          <mesh castShadow receiveShadow rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.22, 0.08, 16, 32]} />
            <meshStandardMaterial
              color="#e2e8f0"
              roughness={0.1}
              metalness={0.9}
              envMapIntensity={2.5}
            />
          </mesh>
          <mesh position={[0, -0.25, 0.12]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.1, 16]} />
            <meshBasicMaterial color="#0f172a" />
          </mesh>
        </group>
      ))}
    </group>
  );
}

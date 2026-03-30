import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBox, Float } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";

/**
 * SyncArrow: A modular 3D arrow that perfectly aligns its head to its circular path.
 */
function SyncArrow({
  radius,
  thickness,
  arc,
  color,
}: {
  radius: number;
  thickness: number;
  arc: number;
  color: string;
}) {
  // Arrowhead math: For Clockwise (CW) motion, the leading edge is at the start of the arc (0 rad).
  // This makes the arrow "pull" the trail behind it.
  const x = radius;
  const y = 0;

  // Tangent at 0 for CCW motion is [0, 1, 0].
  // Since the cone points at [0, 1, 0] by default, we rotate it by PI to point exactly down
  // for a "pulling" animation in CCW or CW depending on the intended leading edge.
  // The user confirmed the arrows were "normal" before, so we revert this to Math.PI.
  const rotationZ = Math.PI;

  return (
    <group rotation={[Math.PI / 2, 0, 0]}>
      {/* The Curved Body (Arc) */}
      <mesh>
        <torusGeometry args={[radius, thickness, 16, 100, arc]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.1}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.8}
          clearcoat={1}
          clearcoatRoughness={0.05}
        />
      </mesh>

      {/* The Arrowhead */}
      <mesh position={[x, y, 0]} rotation={[0, 0, rotationZ]}>
        <coneGeometry args={[thickness * 2.6, thickness * 5.2, 32]} />
        <meshPhysicalMaterial
          color={color}
          roughness={0.1}
          metalness={0.9}
          emissive={color}
          emissiveIntensity={0.8}
          clearcoat={1}
        />
      </mesh>
    </group>
  );
}

/**
 * Icon 07: Sync Data
 */
export function Icon07_SyncData({
  primaryColor = "#0ea5e9", // Cyan/Blue
  accentColor = "#d946ef", // Magenta/Purple
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const arrowGroupRef = useRef<THREE.Group>(null);
  const coreRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    const t = state.clock.elapsedTime * animationIntensity;

    // 1. Rotate Sync Arrows (Forward "Sync" direction)
    if (arrowGroupRef.current && !reducedMotion) {
      arrowGroupRef.current.rotation.y = t * 1.8;
    }

    // 2. Pulse Core Emissive Intensity
    if (coreRef.current) {
      const pulse = (Math.sin(t * 3) + 1) * 0.5;
      coreRef.current.traverse((child) => {
        if (
          child instanceof THREE.Mesh &&
          child.material instanceof THREE.MeshStandardMaterial
        ) {
          child.material.emissiveIntensity = 2 + pulse * 3;
        }
      });
    }
  });

  return (
    <group scale={scale} position={[0, -0.2 * scale, 0]}>
      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={0.1}
        floatIntensity={0.4}
      >
        {/* Central Data Object (Refined Glossy Block) */}
        <group ref={coreRef} position={[0, 0.4, 0]}>
          <RoundedBox
            args={[0.9, 0.9, 0.9]}
            radius={0.15}
            rotation={[Math.PI / 4, Math.PI / 4, 0]}
          >
            <meshPhysicalMaterial
              color={primaryColor}
              emissive={primaryColor}
              emissiveIntensity={1}
              roughness={0.05}
              metalness={0.6}
              transmission={0.6}
              thickness={1.5}
              ior={1.45}
              clearcoat={1}
            />
          </RoundedBox>
          <mesh rotation={[Math.PI / 4, Math.PI / 4, 0]}>
            <boxGeometry args={[0.45, 0.45, 0.45]} />
            <meshStandardMaterial
              color={primaryColor}
              emissive={primaryColor}
              emissiveIntensity={10}
              toneMapped={false}
            />
          </mesh>
        </group>

        {/* Circular Sync Arrows (Refined Geometry) */}
        <group ref={arrowGroupRef} position={[0, 0.4, 0]}>
          <group rotation={[0, 0, 0]}>
            <SyncArrow
              radius={1.2}
              thickness={0.1}
              arc={Math.PI * 0.8}
              color={accentColor}
            />
          </group>
          <group rotation={[0, Math.PI, 0]}>
            <SyncArrow
              radius={1.2}
              thickness={0.1}
              arc={Math.PI * 0.8}
              color={accentColor}
            />
          </group>
        </group>
      </Float>

      <BasePlatform
        primaryColor={primaryColor}
        accentColor={accentColor}
        animationIntensity={animationIntensity}
      />
    </group>
  );
}

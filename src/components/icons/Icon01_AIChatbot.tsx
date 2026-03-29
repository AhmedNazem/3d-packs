import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Sphere } from "@react-three/drei";
import * as THREE from "three";

import type { IconProps } from "../../types/icon";
import { BasePlatform } from "../objects/BasePlatform";

/**
 * Icon 01: AI Chatbot Assistant
 * A high-gloss speech bubble icon with glowing eyes.
 * Follows the project's modular standards for commercial-grade assets.
 */
export function Icon01_AIChatbot({
  primaryColor = "#0ea5e9",
  accentColor = "#d946ef",
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const eyeMaterialRef = useRef<THREE.MeshPhysicalMaterial>(null);

  // 1. Shared glossy plastic material props
  const glossy = useMemo(() => ({ roughness: 0.15, metalness: 0.1 }), []);

  // 2. Animation Loop: Pulse the glowing eyes & Float the bubble
  useFrame((state) => {
    const t = state.clock.elapsedTime * animationIntensity;
    
    // Float and rotate the chatbot bubble
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.05 + 0.1;
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.1;
    }

    // Pulse the glowing eyes dynamically via ref
    if (eyeMaterialRef.current) {
      eyeMaterialRef.current.emissiveIntensity = 2 + Math.sin(t * 3) * 1.5;
    }
  });

  return (
    <group position={[0, -0.2 * scale, 0]} scale={scale}>
      {/* Floating Chatbot Bubble Group */}
      <group ref={groupRef}>
        {/* Outer Shell - Glossy Plastic Speech Bubble */}
        <RoundedBox args={[1.8, 1.4, 1.2]} radius={0.4} smoothness={12} castShadow receiveShadow>
          <meshStandardMaterial color={primaryColor} {...glossy} />
        </RoundedBox>

        {/* Speech Bubble "Tail" */}
        <group position={[-0.4, -0.75, 0]} rotation={[0, 0, Math.PI / 4]}>
          <RoundedBox args={[0.5, 0.5, 0.8]} radius={0.1} smoothness={4} castShadow>
            <meshStandardMaterial color={primaryColor} {...glossy} />
          </RoundedBox>
        </group>

        {/* Faceplate Inset - Dark Glass Screen */}
        <RoundedBox args={[1.4, 0.8, 1.25]} position={[0, 0.1, 0.05]} radius={0.2} smoothness={8}>
          <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.9} />
        </RoundedBox>

        {/* Robot Eyes (Glow Managed via Instanced Logic / Shared Material) */}
        <group>
          {/* Left Eye */}
          <Sphere args={[0.12, 32, 32]} position={[-0.3, 0.1, 0.7]}>
            <meshPhysicalMaterial 
              ref={eyeMaterialRef}
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={3}
              toneMapped={false}
            />
          </Sphere>

          {/* Right Eye - Shared pulse through the same material ref if applicable, or duplicate logic */}
          <Sphere args={[0.12, 32, 32]} position={[0.3, 0.1, 0.7]}>
            <meshPhysicalMaterial 
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={3}
              toneMapped={false}
            />
          </Sphere>
        </group>
        
        {/* Tiny decorative glowing node on the forehead */}
        <Sphere args={[0.04, 16, 16]} position={[0, 0.35, 0.7]}>
          <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={2} toneMapped={false} />
        </Sphere>
      </group>

      {/* Standardized Pedestal Platform */}
      <BasePlatform 
        primaryColor={primaryColor} 
        accentColor={accentColor} 
        animationIntensity={animationIntensity}
      />
    </group>
  );
}

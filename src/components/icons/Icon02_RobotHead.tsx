import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox, Sphere, Cylinder } from "@react-three/drei";
import * as THREE from "three";

import type { IconProps } from "../../types/icon";
import { BasePlatform } from "../objects/BasePlatform";

/**
 * Icon 02: Robot Head
 * A detailed robotic head with glowing eyes and an antenna.
 * Follows the project's modular standards for commercial-grade assets.
 */
export function Icon02_RobotHead({
  primaryColor = "#0ea5e9",
  accentColor = "#d946ef",
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  
  // Animation refs for material pulsing
  const antennaTipRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const eyeLeftRef = useRef<THREE.MeshPhysicalMaterial>(null);
  const eyeRightRef = useRef<THREE.MeshPhysicalMaterial>(null);

  // 1. Shared glossy plastic material props
  const glossy = useMemo(() => ({ roughness: 0.15, metalness: 0.1 }), []);

  // 2. Animation Loop: Pulse elements & Float the head
  useFrame((state) => {
    const t = state.clock.elapsedTime * animationIntensity;
    
    // Float and rotate the entire head
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.05 + 0.1;
      groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.1;
    }

    // Dynamic pulses via refs
    const eyePulse = 2.5 + Math.sin(t * 2.5) * 1.8;
    const antennaPulse = 3 + Math.sin(t * 3.5) * 2;

    if (eyeLeftRef.current) eyeLeftRef.current.emissiveIntensity = eyePulse;
    if (eyeRightRef.current) eyeRightRef.current.emissiveIntensity = eyePulse;
    if (antennaTipRef.current) antennaTipRef.current.emissiveIntensity = antennaPulse;
  });

  return (
    <group position={[0, -0.2 * scale, 0]} scale={scale}>
      {/* Floating Robot Head Group */}
      <group ref={groupRef}>
        {/* Main Head Body */}
        <RoundedBox args={[1.6, 1.5, 1.4]} radius={0.35} smoothness={12} castShadow receiveShadow>
          <meshStandardMaterial color={primaryColor} {...glossy} />
        </RoundedBox>

        {/* Antenna Stalk */}
        <Cylinder args={[0.04, 0.04, 0.5, 16]} position={[0, 1.0, 0]} castShadow>
          <meshStandardMaterial color={primaryColor} {...glossy} />
        </Cylinder>

        {/* Antenna Tip Ball (glowing) */}
        <Sphere args={[0.1, 32, 32]} position={[0, 1.35, 0]}>
          <meshPhysicalMaterial
            ref={antennaTipRef}
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={3}
            toneMapped={false}
          />
        </Sphere>

        {/* Visor / Eye Panel (dark glass inset) */}
        <RoundedBox args={[1.2, 0.55, 1.45]} position={[0, 0.15, 0]} radius={0.15} smoothness={8}>
          <meshStandardMaterial color="#0f172a" roughness={0.08} metalness={0.95} />
        </RoundedBox>

        {/* Eyes Group */}
        <group>
          {/* Left Eye */}
          <Sphere args={[0.13, 32, 32]} position={[-0.3, 0.15, 0.73]}>
            <meshPhysicalMaterial
              ref={eyeLeftRef}
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={3}
              toneMapped={false}
            />
          </Sphere>

          {/* Right Eye */}
          <Sphere args={[0.13, 32, 32]} position={[0.3, 0.15, 0.73]}>
            <meshPhysicalMaterial
              ref={eyeRightRef}
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={3}
              toneMapped={false}
            />
          </Sphere>
        </group>

        {/* Ear Panels */}
        <group>
          {/* Left Ear Panel */}
          <RoundedBox args={[0.15, 0.45, 0.5]} position={[-0.88, 0.05, 0]} radius={0.06} smoothness={4} castShadow>
            <meshStandardMaterial
              color={new THREE.Color(primaryColor).offsetHSL(0, 0, -0.08).getHex()}
              {...glossy}
            />
          </RoundedBox>

          {/* Right Ear Panel */}
          <RoundedBox args={[0.15, 0.45, 0.5]} position={[0.88, 0.05, 0]} radius={0.06} smoothness={4} castShadow>
            <meshStandardMaterial
              color={new THREE.Color(primaryColor).offsetHSL(0, 0, -0.08).getHex()}
              {...glossy}
            />
          </RoundedBox>
        </group>

        {/* Mouth Grille */}
        {[-0.28, -0.37, -0.46].map((y, i) => (
          <RoundedBox key={`grille-${i}`} args={[0.5, 0.04, 1.42]} position={[0, y, 0]} radius={0.02} smoothness={4}>
            <meshStandardMaterial color="#0f172a" roughness={0.1} metalness={0.8} />
          </RoundedBox>
        ))}

        {/* Forehead Indicator Light */}
        <Sphere args={[0.04, 16, 16]} position={[0, 0.52, 0.7]}>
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

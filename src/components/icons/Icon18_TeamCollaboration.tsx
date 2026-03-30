import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { TeamAvatars } from "../objects/TeamCollaboration/TeamAvatars";

/**
 * Icon 18: Team Collaboration
 * A high-fidelity 3D team representation featuring pastel glossy aesthetics.
 * Adheres to Yara's "Senior 3D Designer" quality standards.
 */
export function Icon18_TeamCollaboration({
  primaryColor = "#cbd5e1", // Platform primary
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;

    // Slow, professional 3/4 "Hero View" rotation
    groupRef.current.rotation.y = Math.PI / 8 + Math.sin(t * 0.3) * 0.04;
    groupRef.current.rotation.x = Math.PI / 24 + Math.cos(t * 0.2) * 0.02;
  });

  return (
    <group scale={scale} position={[0, -0.4, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={0.15}
        floatIntensity={0.4}
      >
        <group ref={groupRef} position={[0, 1.1, 0]}>
          {/* Main Team Composition */}
          <TeamAvatars />
        </group>
      </Float>

      <BasePlatform
        primaryColor={primaryColor}
        accentColor="#334155" // Dark slate accent for contrast
        animationIntensity={animationIntensity}
      />

      {/* Soft Studio GI-style Contact Shadows */}
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.35}
        scale={7}
        blur={3}
        far={2.5}
        color="#000000"
      />
    </group>
  );
}

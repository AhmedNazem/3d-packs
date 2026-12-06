import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { ProfileCard } from "../objects/UserProfile/ProfileCard";

/**
 * Icon 12: User Profile
 * A floating profile card with an extruded avatar.
 */
export function Icon12_UserProfile({
  primaryColor = "#0ea5e9",
  accentColor = "#22c55e",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;

    // Slow, professional 3/4 breathing rotation
    groupRef.current.rotation.y = Math.PI / 8 + Math.sin(t * 0.3) * 0.04;
    groupRef.current.rotation.x = Math.PI / 12 + Math.cos(t * 0.2) * 0.02;
  });

  return (
    <group scale={scale} position={[0, -0.4, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={0.15}
        floatIntensity={0.4}
      >
        <group ref={groupRef} position={[0, 1.1, 0]}>
          <ProfileCard primaryColor={primaryColor} accentColor={accentColor} />
        </group>
      </Float>

      <BasePlatform
        primaryColor={primaryColor}
        accentColor={accentColor}
        animationIntensity={animationIntensity}
      />

      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.4}
        scale={7}
        blur={2.8}
        far={2.5}
        color="#000000"
      />
    </group>
  );
}

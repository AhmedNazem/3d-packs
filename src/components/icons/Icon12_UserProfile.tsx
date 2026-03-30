import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { UserAvatar } from "../objects/UserProfile/UserAvatar";
import { IconBackdrop } from "../objects/UserProfile/IconBackdrop";

/**
 * Icon 12: User Profile (SaaS Premium Redesign)
 * A high-fidelity 3D profile featuring extruded geometry and a contrast shield.
 * Adheres to Yara's "Senior 3D Designer" quality standards.
 */
export function Icon12_UserProfile({
  primaryColor = "#cbd5e1", // Light grey as requested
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
          {/* Circular Backdrop */}
          <IconBackdrop color="#475569" />

          {/* Main User Avatar - Extruded Shape */}
          <UserAvatar primaryColor={primaryColor} />
        </group>
      </Float>

      <BasePlatform
        primaryColor={primaryColor}
        accentColor="#334155"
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

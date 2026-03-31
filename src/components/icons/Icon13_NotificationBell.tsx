import { useRef } from "react";
import * as THREE from "three";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { NotificationBell } from "../objects/NotificationBell";

/**
 * Icon 13: Notification Bell (Premium 3D Redesign)
 * Features a high-gloss yellow bell, red clapper, and animated sound waves.
 * Adheres to Yara's "Senior 3D Designer" quality standards.
 */
export function Icon13_NotificationBell({
  primaryColor = "#FACC15",
  accentColor = "#EF4444",
  color3 = "#EAB308",
  color4 = "#CBD5E1",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  return (
    <group scale={scale} position={[0, -0.4, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.5 * animationIntensity}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <group ref={groupRef} position={[0, 1.2, 0]}>
          {/* Main Bell Object with its internal animations */}
          <NotificationBell 
            primaryColor={primaryColor}
            accentColor={accentColor}
            color3={color3}
            color4={color4}
          />
        </group>
      </Float>

      {/* Decorative Branding Platform */}
      <BasePlatform
        primaryColor={primaryColor}
        accentColor="#EAB308"
        animationIntensity={animationIntensity}
      />

      {/* High-fidelity Ground Shadows */}
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.4}
        scale={8}
        blur={2.5}
        far={2}
        color="#000000"
      />
    </group>
  );
}

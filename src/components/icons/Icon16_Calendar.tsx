import { useRef } from "react";
import * as THREE from "three";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { CalendarBody } from "../objects/Calendar/CalendarBody";
import { CalendarGrid } from "../objects/Calendar/CalendarGrid";

/**
 * Icon 16: Calendar (Premium 3D Redesign)
 * Features a soft glossy calendar with an animated highlighted date block.
 * Adheres to Yara's "Senior 3D Designer" quality standards.
 */
export function Icon16_Calendar({
  primaryColor = "#3b82f6",
  accentColor = "#f43f5e",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  return (
    <group scale={scale} position={[0, -0.4, 0]}>
      {/* Floating Main Component Assembly */}
      <Float
        speed={reducedMotion ? 0 : 1.2 * animationIntensity}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <group ref={groupRef} position={[0, 1.2, 0]}>
          <CalendarBody
            primaryColor={primaryColor}
            accentColor={accentColor}
            animationIntensity={animationIntensity}
          />
          <CalendarGrid
            primaryColor={primaryColor}
            accentColor={accentColor}
            animationIntensity={animationIntensity}
          />
        </group>
      </Float>

      {/* Decorative Branding Platform for pack consistency */}
      <BasePlatform
        primaryColor={primaryColor}
        accentColor={accentColor}
        animationIntensity={animationIntensity}
      />

      {/* High-fidelity Ground Shadows */}
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.4}
        scale={10}
        blur={2.5}
        far={2}
        color="#000000"
      />
    </group>
  );
}

import { useRef } from "react";
import * as THREE from "three";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { WidgetCard } from "../objects/WidgetCard";

/**
 * Icon 15: Widget Card (Premium 3D Redesign)
 * Features a soft glossy/glass card with an animated mini-chart and value display.
 * Implements modern "Glassmorphism" for the card body.
 * Adheres to Yara's "Senior 3D Designer" quality standards.
 */
export function Icon15_WidgetCard({
  primaryColor = "#60a5fa",
  accentColor = "#f472b6",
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
          {/* Main Widget Card Assembly */}
          <WidgetCard 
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

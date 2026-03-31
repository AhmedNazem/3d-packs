import { useRef } from "react";
import * as THREE from "three";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { SlidersControl } from "../objects/SlidersControl";

/**
 * Icon 14: Sliders Control (Premium 3D Redesign)
 * Features multiple adjustable vertical bars representing settings customization.
 * Implements a modern "Glassmorphism" base and high-gloss slider handles.
 * Adheres to Yara's "Senior 3D Designer" quality standards.
 */
export function Icon14_SlidersControl({
  primaryColor = "#60a5fa",
  accentColor = "#10b981",
  color3 = "#f43f5e",
  color4 = "#f8fafc",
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
        rotationIntensity={0.15}
        floatIntensity={0.6}
      >
        <group ref={groupRef} position={[0, 1.2, 0]}>
          {/* Main Sliders Control with its internal animations */}
          <SlidersControl 
            primaryColor={primaryColor}
            accentColor={accentColor}
            color3={color3}
            color4={color4}
          />
        </group>
      </Float>

      {/* Decorative Branding Platform for pack consistency */}
      <BasePlatform
        primaryColor={primaryColor}
        accentColor="#4f46e5"
        animationIntensity={animationIntensity}
      />

      {/* High-fidelity Ground Shadows */}
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.45}
        scale={10}
        blur={2.8}
        far={2}
        color="#000000"
      />
    </group>
  );
}

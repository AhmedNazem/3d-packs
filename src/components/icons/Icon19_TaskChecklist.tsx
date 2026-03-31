import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { ChecklistBoard } from "../objects/TaskChecklist/ChecklistBoard";
import { ChecklistItem } from "../objects/TaskChecklist/ChecklistItem";

/**
 * Icon 19: Task Checklist
 * A premium 3D task management icon highlighting smooth glossy materials
 * and soft UI aesthetics to match Yara's design standards.
 * Adheres strictly to the < 150 lines per file modular architecture limit.
 */
export function Icon19_TaskChecklist({
  primaryColor = "#f8fafc", // White base platform
  accentColor = "#ef4444",
  color3 = "#cbd5e1",
  color4 = "#0f172a",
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
        rotationIntensity={0.1}
        floatIntensity={0.3}
      >
        <group ref={groupRef} position={[0, 1.2, 0]}>
          {/* Base Clipboard/Board Container */}
          <ChecklistBoard primaryColor={primaryColor} clipColor={color3} />

          {/* List Items staggered with animated checkmarks - moved closer to board to remove gap */}
          <ChecklistItem position={[0, 0.8, -0.01]} checked={true} delay={0.2} accentColor={accentColor} textColor={color4} />
          <ChecklistItem position={[0, 0.1, -0.01]} checked={true} delay={0.6} accentColor={accentColor} textColor={color4} />
          <ChecklistItem position={[0, -0.6, -0.01]} checked={true} delay={1.0} accentColor={accentColor} textColor={color4} />
          <ChecklistItem position={[0, -1.3, -0.01]} checked={false} delay={1.4} accentColor={accentColor} textColor={color4} />
        </group>
      </Float>

      <BasePlatform
        primaryColor={primaryColor}
        accentColor="#94a3b8" // Slate 400 accent for contrast
        animationIntensity={animationIntensity}
      />

      {/* Studio Global Illumination Contact Shadows */}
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

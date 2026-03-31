import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { ChartBase } from "../objects/BarChart/ChartBase";
import { ChartBars } from "../objects/BarChart/ChartBars";

/**
 * Icon 26: Bar Chart
 * A glossy 3D bar chart with four rising columns on a dark floor plate
 * with x/y axes and horizontal grid lines. The tallest bar is accent-lit
 * with pulsing cyan emissive.
 *
 * Animation:
 *  - Ambient sway (Float + slow manual rotation)
 *  - Bars rise from zero on mount (ease-out cubic, staggered)
 *  - Bars breathe with per-column sin offsets
 *  - Accent bar pulses emissive glow
 */
export function Icon26_BarChart({
  primaryColor = "#4f46e5",
  accentColor = "#00e5ff",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.elapsedTime * animationIntensity;
    groupRef.current.rotation.y = Math.PI / 10 + Math.sin(t * 0.32) * 0.07;
    groupRef.current.rotation.x = Math.PI / 28 + Math.cos(t * 0.25) * 0.025;
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.3}
        rotationIntensity={0.07}
        floatIntensity={0.16}
      >
        <group ref={groupRef} position={[0, 0.25, 0]} scale={0.88}>
          <ChartBase primaryColor={primaryColor} accentColor={accentColor} />
          <ChartBars
            primaryColor={primaryColor}
            accentColor={accentColor}
            animationIntensity={animationIntensity}
          />
        </group>
      </Float>

      <BasePlatform
        primaryColor="#f1f5f9"
        accentColor="#cbd5e1"
        animationIntensity={animationIntensity}
      />

      <ContactShadows
        position={[0, -1.0, 0]}
        opacity={0.4}
        scale={6}
        blur={2.5}
        far={3}
        color="#000000"
      />
    </group>
  );
}

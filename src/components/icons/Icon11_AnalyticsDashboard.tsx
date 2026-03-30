import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { DashboardFrame } from "../objects/Dashboard/DashboardFrame";
import { DashboardChartAdvanced } from "../objects/Dashboard/DashboardChartAdvanced";
import { DashboardUILayout } from "../objects/Dashboard/DashboardUILayout";

/**
 * Icon 11: Analytics Dashboard (Professional Redesign)
 * A modern, high-fidelity 3D device featuring volumetric charts and detailed UI.
 * Performance-optimized and anti-glare calibrated.
 */
export function Icon11_AnalyticsDashboard({
  primaryColor = "#0ea5e9",
  accentColor = "#c4168aff",
  scale = 1.15, // Adjusted for device depth
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;

    // Slow, professional 3/4 breathing rotation
    groupRef.current.rotation.y = Math.PI / 8 + Math.sin(t * 0.3) * 0.05;
    groupRef.current.rotation.x = Math.PI / 12 + Math.cos(t * 0.2) * 0.03;
  });

  return (
    <group scale={scale} position={[0, -0.4 * scale, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={0.15}
        floatIntensity={0.4}
      >
        <group ref={groupRef} position={[0, 1.2 * scale, 0]}>
          {/* Professional Bezel & Recessed Screen */}
          <DashboardFrame />

          {/* New Volumetric Area & Grouped Charts */}
          <DashboardChartAdvanced
            primaryColor={primaryColor}
            accentColor={accentColor}
            animationIntensity={animationIntensity}
          />

          {/* New Detailed UI: Sidebar, Header, KPI Cards */}
          <DashboardUILayout accentColor={accentColor} />
        </group>
      </Float>

      <BasePlatform
        primaryColor={primaryColor}
        accentColor={accentColor}
        animationIntensity={animationIntensity}
      />

      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.35}
        scale={7}
        blur={2.5}
        far={2}
        color={primaryColor}
      />
    </group>
  );
}

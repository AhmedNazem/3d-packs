import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { PieSlices } from "../objects/PieChart/PieSlices";

/**
 * Icon 27: Pie Chart
 * A glossy 3D pie chart with four wedge segments on a dark disc base.
 * The accent (cyan) segment is exploded outward for emphasis.
 *
 * Animation:
 *  - Ambient sway (Float + slow manual rotation)
 *  - Slices rise from flat on mount (ease-out cubic, staggered)
 *  - Slices breathe with per-slice sin offsets
 *  - Accent slice pulses emissive glow
 */
export function Icon27_PieChart({
  primaryColor = "#4f46e5",
  accentColor = "#00e5ff",
  color3 = "#7c3aed",
  color4 = "#a78bfa",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.elapsedTime * animationIntensity;
    groupRef.current.rotation.y = Math.PI / 8 + Math.sin(t * 0.3) * 0.08;
    groupRef.current.rotation.x = Math.PI / 24 + Math.cos(t * 0.22) * 0.025;
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.3}
        rotationIntensity={0.07}
        floatIntensity={0.16}
      >
        <group ref={groupRef} position={[0, 0.18, 0]} scale={0.86}>
          {/* Dark disc base under the pie */}
          <mesh position={[0, -0.04, 0]} receiveShadow>
            <cylinderGeometry args={[1.32, 1.32, 0.07, 64]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.45}
              metalness={0.12}
            />
          </mesh>

          <PieSlices
            primaryColor={primaryColor}
            accentColor={accentColor}
            color3={color3}
            color4={color4}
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

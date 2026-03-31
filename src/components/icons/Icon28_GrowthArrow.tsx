import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { ArrowBody } from "../objects/GrowthArrow/ArrowBody";
import { TrendBars } from "../objects/GrowthArrow/TrendBars";

/**
 * Icon 28: Growth Arrow
 * Three ascending staircase bars on a dark disc base, with a flat rectangular
 * 3D arrow (ExtrudeGeometry) floating above them pointing straight up.
 *
 * Animation:
 *  - Ambient sway (Float + slow manual rotation)
 *  - Bars rise from flat on mount (staggered ease-out cubic)
 *  - Arrow scales up from its base after bars are done
 *  - Arrow pulses cyan emissive glow
 */
export function Icon28_GrowthArrow({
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
        <group ref={groupRef} position={[0, 0.22, 0]} scale={0.9}>
          {/* Dark disc base */}
          <mesh position={[0, -0.7, 0]} receiveShadow>
            <cylinderGeometry args={[1.32, 1.32, 0.07, 64]} />
            <meshStandardMaterial
              color="#0f172a"
              roughness={0.45}
              metalness={0.12}
            />
          </mesh>

          {/* Background trend staircase */}
          <TrendBars
            primaryColor={primaryColor}
            animationIntensity={animationIntensity}
          />

          {/* Arrow tilted -45°, centered above all 3 bars.
              Arrow h-projection = 1.40·sin45 = 0.99, matching bar x-span (-0.72→0.28).
              group_x = -0.72 → tail above bar 1, tip at x=0.27 above bar 3.
              group_y =  0.05 → tail y=0.05, gap of 0.265 above bar 1 top (-0.215) ✓
              tip world pos: (-0.72+0.99, 0.05+0.99) = (0.27, 1.04) */}
          <group position={[-0.72, 0.05, 0]} rotation={[0, 0, -Math.PI / 4]}>
            <ArrowBody
              primaryColor={primaryColor}
              accentColor={accentColor}
              animationIntensity={animationIntensity}
            />
          </group>

          {/* Accent glow dot at arrow tip */}
          <mesh position={[0.27, 1.04, 0.07]}>
            <sphereGeometry args={[0.055, 12, 12]} />
            <meshBasicMaterial color={accentColor} toneMapped={false} />
          </mesh>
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

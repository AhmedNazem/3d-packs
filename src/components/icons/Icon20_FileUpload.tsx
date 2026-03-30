import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { CloudBody } from "../objects/FileUpload/CloudBody";
import { UploadArrow } from "../objects/FileUpload/UploadArrow";

/**
 * Icon 20: File Upload
 * A premium 3D upload icon featuring a glossy, soft minimal cloud and
 * an animated pastel arrow to fit modern WebGL hero sections.
 * Stays strictly within the <150 lines rule.
 */
export function Icon20_FileUpload({
  primaryColor = "#2f2f2f", // Soft white cloud
  accentColor = "#8ecae6", // Pastel shiny blue arrow
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;

    // Slow, professional 3/4 "Hero View" ambient rotation
    groupRef.current.rotation.y = Math.PI / 6 + Math.sin(t * 0.4) * 0.05;
    groupRef.current.rotation.x = Math.PI / 16 + Math.cos(t * 0.3) * 0.03;
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={0.15}
        floatIntensity={0.25}
      >
        <group ref={groupRef} position={[0, 0.4, 0]}>
          {/* Redesigned Glass-Plate cloud */}
          <group scale={0.9}>
            <CloudBody color={primaryColor} opacity={1.0} />
          </group>

          {/* Strict upward arrow sitting flush against the flat glass plate (scaled down) */}
          <group position={[0, -0.05, 0.35]} scale={0.7}>
            <UploadArrow
              color={accentColor}
              animationIntensity={animationIntensity}
            />
          </group>
        </group>
      </Float>

      {/* Reused base platform with a complementary subtle tone */}
      <BasePlatform
        primaryColor="#f1f5f9"
        accentColor="#cbd5e1"
        animationIntensity={animationIntensity}
      />

      {/* Studio Lighting global ambient drop shadow */}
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

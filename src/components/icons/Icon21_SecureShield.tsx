import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { ShieldBody } from "../objects/SecureShield/ShieldBody";
import { ShieldCheckmark } from "../objects/SecureShield/ShieldCheckmark";

/**
 * Icon 21: Secure Shield
 * A premium 3D icon representing security, protection, and verification.
 * Adheres to Yara's strict standards: high-gloss organic aesthetic and modular under 150 lines.
 */
export function Icon21_SecureShield({
  primaryColor = "#6b6b6b", // Dark enough to read grey under intensity 1.5 scene lighting
  accentColor = "#000000", // Black checkmark
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  // Subtle ambient rotation appropriate for a "Hero View"
  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;

    groupRef.current.rotation.y = Math.PI / 8 + Math.sin(t * 0.5) * 0.08;
    groupRef.current.rotation.x = Math.PI / 16 + Math.cos(t * 0.4) * 0.04;
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={0.2}
        floatIntensity={0.3}
      >
        <group ref={groupRef} position={[0, 0.5, 0]}>
          <group scale={1.2}>
            {/* Soft, perfectly glossy shield geometry */}
            <ShieldBody color={primaryColor} opacity={1.0} />

            {/* Checkmark sitting embedded slightly inside the shield */}
            <group position={[0, -0.1, 0.15]} scale={0.85}>
              <ShieldCheckmark
                color={accentColor}
                animationIntensity={animationIntensity}
              />
            </group>
          </group>
        </group>
      </Float>

      {/* Reused base platform serving as the studio grounding */}
      <BasePlatform
        primaryColor="#f1f5f9"
        accentColor="#cbd5e1"
        animationIntensity={animationIntensity}
      />

      {/* Soft global illumination setup contact shadows */}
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

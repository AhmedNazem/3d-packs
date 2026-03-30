import { useRef } from "react";
import * as THREE from "three";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { EmailEnvelope } from "../objects/EmailInbox/EmailEnvelope";
import { EmailLetter } from "../objects/EmailInbox/EmailLetter";

/**
 * Icon 17: Email Inbox
 * Features a soft glossy envelope with an animated letter sliding out to represent incoming emails.
 * Adheres to Yara's "Senior 3D Designer" quality standards.
 */
export function Icon17_EmailInbox({
  primaryColor = "#3b82f6",
  accentColor = "#f43f5e",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  // Floating speed obeys accessibility
  const floatSpeed = reducedMotion ? 0 : 1.2 * animationIntensity;
  const activeIntensity = reducedMotion ? 0 : animationIntensity;

  return (
    <group scale={scale} position={[0, -0.4, 0]}>
      {/* Floating Main Component Assembly */}
      <Float
        speed={floatSpeed}
        rotationIntensity={0.25}
        floatIntensity={0.6}
        floatingRange={[-0.1, 0.1]}
      >
        {/* Slightly angled towards the camera (front 3/4 angle view) */}
        <group ref={groupRef} position={[0, 1.2, 0]} rotation={[0, -0.3, 0]}>
          <EmailLetter
            accentColor={accentColor}
            animationIntensity={activeIntensity}
          />
          <EmailEnvelope
            primaryColor="#e8cead" // Realistic manila/beige envelope color override
            animationIntensity={activeIntensity}
          />
        </group>
      </Float>

      {/* Decorative Branding Platform for pack consistency */}
      <BasePlatform
        primaryColor={primaryColor}
        accentColor={accentColor}
        animationIntensity={activeIntensity}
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

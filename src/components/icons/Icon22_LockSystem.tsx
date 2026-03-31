import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { LockBody } from "../objects/LockSystem/LockBody";
import { LockShackle } from "../objects/LockSystem/LockShackle";
import { LockKeyhole } from "../objects/LockSystem/LockKeyhole";

/**
 * Icon 22: Lock System
 * A premium 3D padlock with a metallic shackle, glossy plastic body,
 * and a breathing cyan keyhole glow. The shackle performs a subtle
 * "click" drop every 3 seconds to imply locking.
 */
export function Icon22_LockSystem({
  primaryColor = "#3B3F8C",
  accentColor = "#00E5FF",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const shackleRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime * animationIntensity;

    // Slow ambient sway
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.PI / 8 + Math.sin(t * 0.45) * 0.1;
      groupRef.current.rotation.x = Math.PI / 16 + Math.cos(t * 0.35) * 0.04;
    }

    // Shackle click — every 3 s, dips smoothly then snaps back
    if (shackleRef.current) {
      const phase = (t % 3) / 3; // 0 → 1 over 3 s
      const dip = phase < 0.1
        ? Math.sin((phase / 0.1) * Math.PI) * -0.12
        : 0;
      shackleRef.current.position.y = dip;
    }
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={0.15}
        floatIntensity={0.25}
      >
        <group ref={groupRef} position={[0, 0.4, 0]} scale={1.45}>
          {/* Glossy plastic lock body */}
          <LockBody color={primaryColor} />

          {/* Breathing keyhole on front face */}
          <LockKeyhole color={accentColor} />

          {/* Metallic shackle — animated click drop */}
          <group ref={shackleRef}>
            <LockShackle />
          </group>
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

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { KeyBow } from "../objects/PasswordKey/KeyBow";
import { KeyBlade } from "../objects/PasswordKey/KeyBlade";
import { KeyTeeth } from "../objects/PasswordKey/KeyTeeth";

/**
 * Icon 23: Password Key
 * A classic 3D key — glossy blue/purple bow with a soft cyan inner glow,
 * flat blade with three variable-height cut teeth.
 *
 * Animation:
 *  - Slow ambient sway (Float + manual rotation)
 *  - Every 4 s: a smooth "turn" — 30° CW then back — simulating key insertion
 */
export function Icon23_PasswordKey({
  primaryColor = "#3B3F8C",
  accentColor = "#00E5FF",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const keyRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime * animationIntensity;

    // Gentle ambient tilt sway
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.PI / 10 + Math.sin(t * 0.4) * 0.12;
      groupRef.current.rotation.x = Math.PI / 20 + Math.cos(t * 0.3) * 0.04;
    }

    // "Turn" animation every 4 s — rotate Z by 30° then ease back
    if (keyRef.current) {
      const cycle = (t % 4) / 4; // 0 → 1 over 4 s
      let turn = 0;
      if (cycle < 0.12) {
        // ease in to 30°
        turn = Math.sin((cycle / 0.12) * Math.PI * 0.5) * (Math.PI / 6);
      } else if (cycle < 0.28) {
        // hold
        turn = Math.PI / 6;
      } else if (cycle < 0.42) {
        // ease back
        turn = Math.cos(((cycle - 0.28) / 0.14) * Math.PI * 0.5) * (Math.PI / 6);
      }
      keyRef.current.rotation.z = -turn;
    }
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.8}
        rotationIntensity={0.12}
        floatIntensity={0.22}
      >
        <group ref={groupRef} position={[0, 0.4, 0]} scale={1.35}>
          {/* Key assembly — bow centered at origin, blade extends right */}
          <group ref={keyRef} position={[-0.31, 0, 0]}>
            <KeyBow color={primaryColor} accentColor={accentColor} />
            <KeyBlade color={primaryColor} />
            <KeyTeeth color={primaryColor} />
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

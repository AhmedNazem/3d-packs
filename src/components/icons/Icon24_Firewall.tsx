import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { FirewallWall } from "../objects/Firewall/FirewallWall";
import { FirewallFlames } from "../objects/Firewall/FirewallFlames";
import { FirewallScanLine } from "../objects/Firewall/FirewallScanLine";

/**
 * Icon 24: Firewall
 * A glossy brick barrier wall with stylized flames rising behind it and a
 * scanning cyan beam sweeping across the face — communicating active protection.
 *
 * Animation:
 *  - Slow ambient sway (Float + manual rotation)
 *  - Each flame flickers independently (scale.y + rotation.z oscillation)
 *  - Cyan scan line sweeps bottom-to-top, cycling every ~2.8 s
 */
export function Icon24_Firewall({
  primaryColor = "#3B3F8C",
  accentColor = "#FF6B35",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.elapsedTime * animationIntensity;
    groupRef.current.rotation.y = Math.PI / 10 + Math.sin(t * 0.4) * 0.1;
    groupRef.current.rotation.x = Math.PI / 20 + Math.cos(t * 0.3) * 0.04;
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.6}
        rotationIntensity={0.1}
        floatIntensity={0.2}
      >
        <group ref={groupRef} position={[0, 0.35, 0]} scale={1.05}>
          <FirewallWall color={primaryColor} />
          <FirewallFlames
            accentColor={accentColor}
            animationIntensity={animationIntensity}
          />
          <FirewallScanLine
            color="#00E5FF"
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

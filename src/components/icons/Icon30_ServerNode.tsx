import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { ServerRack } from "../objects/ServerNode/ServerRack";

/**
 * Icon 30: Server Node
 * A modern 3D icon representing a backend server system with indicator lights.
 * 
 * Animation:
 *  - Gentle floating and swaying
 *  - Indicator lights blinking on each server rack blade
 *  - Subtle breathing/pulsing effect and depth movement on the blades
 */
export function Icon30_ServerNode({
  primaryColor = "#8b5cf6",
  accentColor = "#14b8a6",
  color3 = "#cbd5e1",
  color4 = "#334155",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.elapsedTime * animationIntensity;
    
    // Ambient floating rotation slightly offset so front panel is visible
    groupRef.current.rotation.y = -Math.PI / 12 + Math.sin(t * 0.2) * 0.15;
    groupRef.current.rotation.x = Math.PI / 24 + Math.cos(t * 0.15) * 0.05;
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={0.05}
        floatIntensity={0.15}
      >
        <group ref={groupRef} position={[0, 0.1, 0]}>
          <ServerRack 
            primaryColor={primaryColor} 
            accentColor={accentColor} 
            color3={color3}
            color4={color4}
            animationIntensity={animationIntensity} 
          />
        </group>
      </Float>

      <BasePlatform
        primaryColor="#f8fafc"
        accentColor="#e2e8f0"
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

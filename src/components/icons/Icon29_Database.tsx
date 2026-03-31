import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { DatabaseStack } from "../objects/Database/DatabaseStack";

/**
 * Icon 29: Database
 * A stack of three cylindrical server disks representing data storage.
 * 
 * Animation:
 *  - Gentle floating and swaying
 *  - Blinking activity lights
 */
export function Icon29_Database({
  primaryColor = "#3b82f6",
  accentColor = "#10b981",
  scale = 1.0,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame(({ clock }) => {
    if (reducedMotion || !groupRef.current) return;
    const t = clock.elapsedTime * animationIntensity;
    
    // Ambient floating rotation slightly offset so front panel is visible
    groupRef.current.rotation.y = Math.PI / 12 + Math.sin(t * 0.2) * 0.15;
    groupRef.current.rotation.x = Math.PI / 24 + Math.cos(t * 0.15) * 0.05;
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.5}
        rotationIntensity={0.05}
        floatIntensity={0.15}
      >
        <group ref={groupRef} position={[0, 0.15, 0]}>
          <DatabaseStack 
            primaryColor={primaryColor} 
            accentColor={accentColor} 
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

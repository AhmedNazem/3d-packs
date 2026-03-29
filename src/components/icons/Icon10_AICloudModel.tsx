import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { CloudBody } from "../objects/CloudBody";
import { AICore } from "../objects/AICore";
import { CloudInternalNetwork } from "../objects/CloudInternalNetwork";
import { CloudDataFlow } from "../objects/CloudDataFlow";

/**
 * Icon 10: AI Cloud Model (Enhanced Version)
 * A large, intricate cloud with an internal AI synapse network and glowing core.
 */
export function Icon10_AICloudModel({
  primaryColor = "#0ea5e9",
  accentColor = "#d946ef",
  scale = 1.3, // Increased base scale for "Large" feel
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  useFrame((state) => {
    if (reducedMotion || !groupRef.current) return;
    const t = state.clock.elapsedTime * animationIntensity;
    
    // Slow, drifting rotation
    groupRef.current.rotation.y = Math.sin(t * 0.2) * 0.15;
  });

  return (
    <group scale={scale} position={[0, -0.4 * scale, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.2}
        rotationIntensity={0.25}
        floatIntensity={0.4}
      >
        <group ref={groupRef} position={[0, 1.3 * scale, 0]}>
          {/* Internal Detail Layer: AI Synapses */}
          <CloudInternalNetwork accentColor={accentColor} />

          {/* Internal Glowing Core with rings */}
          <AICore accentColor={accentColor} animationIntensity={animationIntensity} />
          
          {/* Main Volumetric Cloud Body (Enhanced) */}
          <CloudBody primaryColor={primaryColor} />
          
          {/* Dense Orbiting Data Particles */}
          <CloudDataFlow accentColor={accentColor} />
        </group>
      </Float>

      {/* Standard Platform Base */}
      <BasePlatform
        primaryColor={primaryColor}
        accentColor={accentColor}
        animationIntensity={animationIntensity}
      />

      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.4}
        scale={8}
        blur={2}
        far={2}
        color={primaryColor}
      />
    </group>
  );
}

import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { FolderBody } from "../objects/EncryptedFolder/FolderBody";
import { FolderLock } from "../objects/EncryptedFolder/FolderLock";
import { EncryptionBits } from "../objects/EncryptedFolder/EncryptionBits";

/**
 * Icon 25: Encrypted Folder
 * A glossy 3D folder with a centered padlock and a grid of glowing cyan
 * data squares flanking it — communicating encryption at rest.
 *
 * Animation:
 *  - Slow ambient sway (Float + manual rotation)
 *  - Padlock pulses its scale subtly on loop
 *  - Encryption bits independently oscillate their emissive glow
 */
export function Icon25_EncryptedFolder({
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
    groupRef.current.rotation.y = Math.PI / 12 + Math.sin(t * 0.35) * 0.08;
    groupRef.current.rotation.x = Math.PI / 24 + Math.cos(t * 0.28) * 0.03;
  });

  return (
    <group scale={scale} position={[0, -0.2, 0]}>
      <Float
        speed={reducedMotion ? 0 : 1.4}
        rotationIntensity={0.08}
        floatIntensity={0.18}
      >
        <group ref={groupRef} position={[0, 0.3, 0]} scale={0.95}>
          <FolderBody color={primaryColor} />
          <FolderLock
            accentColor={accentColor}
            animationIntensity={animationIntensity}
          />
          {!reducedMotion && (
            <EncryptionBits
              color={accentColor}
              animationIntensity={animationIntensity}
            />
          )}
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

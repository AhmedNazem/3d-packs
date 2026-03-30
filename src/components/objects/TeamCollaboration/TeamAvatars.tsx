import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "../../../hooks/useReducedMotion";
import { AvatarGlossy } from "./AvatarGlossy";

/**
 * TeamAvatars: The core representation of Team Collaboration
 * Arranges 3 avatars in a dynamic, 3/4 composition with passive breathing animation.
 */
export function TeamAvatars() {
  const groupRef = useRef<THREE.Group>(null);
  const leftAvatarRef = useRef<THREE.Group>(null);
  const rightAvatarRef = useRef<THREE.Group>(null);
  const centerAvatarRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  // "Pastel, Smooth, Glossy" theme colors
  const colorBlue = "#2f2f2f"; // Center (Leader/Focus)
  const colorPink = "#2f2f2f"; // Left
  const colorYellow = "#2f2f2f"; // Right

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime;

    // Subtle grouped breathing
    if (groupRef.current) {
      groupRef.current.position.y = Math.sin(t * 1.5) * 0.05;
    }

    // Individual subtle offset floating for left/right
    if (leftAvatarRef.current) {
      leftAvatarRef.current.position.y =
        -0.1 + Math.sin(t * 1.3 + Math.PI) * 0.03;
    }
    if (rightAvatarRef.current) {
      rightAvatarRef.current.position.y =
        -0.1 + Math.cos(t * 1.4 + Math.PI / 2) * 0.03;
    }
  });

  return (
    <group ref={groupRef} position={[0, 0, 0]}>
      {/* Left Avatar (Background) */}
      <group
        ref={leftAvatarRef}
        position={[-0.85, -0.1, -0.5]}
        rotation={[0, Math.PI / 8, 0]}
      >
        <AvatarGlossy color={colorPink} scale={0.9} />
      </group>

      {/* Right Avatar (Background) */}
      <group
        ref={rightAvatarRef}
        position={[0.85, -0.1, -0.5]}
        rotation={[0, -Math.PI / 8, 0]}
      >
        <AvatarGlossy color={colorYellow} scale={0.9} />
      </group>

      {/* Center Avatar (Foreground/Focus) */}
      <group ref={centerAvatarRef} position={[0, 0.0, 0.4]}>
        <AvatarGlossy color={colorBlue} scale={1.1} />
      </group>
    </group>
  );
}

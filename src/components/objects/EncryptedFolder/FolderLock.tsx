import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";

interface FolderLockProps {
  accentColor: string;
  animationIntensity: number;
}

export function FolderLock({ accentColor, animationIntensity }: FolderLockProps) {
  const lockRef = useRef<THREE.Group>(null);

  useFrame(({ clock }) => {
    if (!lockRef.current) return;
    const t = clock.elapsedTime * animationIntensity;
    const pulse = 1 + Math.sin(t * 2.2) * 0.035;
    lockRef.current.scale.setScalar(pulse);
  });

  return (
    // Lock group sits on the folder face; z=0.1 places the rear flush inside the folder body
    <group ref={lockRef} position={[0, -0.05, 0.1]}>
      {/* Lock body */}
      <RoundedBox args={[0.44, 0.38, 0.18]} radius={0.06} smoothness={4} castShadow>
        <meshStandardMaterial
          color="#2d2d2d"
          roughness={0.18}
          metalness={0.55}
          emissive={accentColor}
          emissiveIntensity={0.12}
        />
      </RoundedBox>

      {/* Shackle — half-torus arc, legs drop into lock body top */}
      <mesh position={[0, 0.19, 0.02]}>
        <torusGeometry args={[0.145, 0.052, 8, 16, Math.PI]} />
        <meshStandardMaterial
          color="#c7d2fe"
          roughness={0.08}
          metalness={0.85}
          emissive={accentColor}
          emissiveIntensity={0.22}
        />
      </mesh>

      {/* Keyhole circle — rotated so axis goes along Z, recessed flush into lock face */}
      <mesh position={[0, 0.04, 0.065]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.068, 0.068, 0.05, 16]} />
        <meshStandardMaterial color="#08061a" roughness={0.6} metalness={0.1} />
      </mesh>

      {/* Keyhole slot — recessed flush into lock face */}
      <mesh position={[0, -0.065, 0.065]}>
        <boxGeometry args={[0.058, 0.1, 0.05]} />
        <meshStandardMaterial color="#08061a" roughness={0.6} metalness={0.1} />
      </mesh>
    </group>
  );
}

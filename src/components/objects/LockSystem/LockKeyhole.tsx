import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface LockKeyholeProps {
  color?: string;
}

/**
 * Keyhole decal — a circle + rectangular notch with a breathing cyan emissive glow.
 * Positioned flush against the front face of the lock body.
 */
export function LockKeyhole({ color = "#00E5FF" }: LockKeyholeProps) {
  const circleMat = useRef<THREE.MeshStandardMaterial>(null);
  const rectMat = useRef<THREE.MeshStandardMaterial>(null);

  useFrame(({ clock }) => {
    const intensity = 0.6 + Math.sin(clock.elapsedTime * 1.8) * 0.4;
    if (circleMat.current) circleMat.current.emissiveIntensity = intensity;
    if (rectMat.current) rectMat.current.emissiveIntensity = intensity;
  });

  return (
    // Sits just in front of the body front face (body depth 0.32 → face at z=0.16)
    <group position={[0, 0.02, 0.167]}>
      {/* Circle — top of keyhole */}
      <mesh position={[0, 0.07, 0]}>
        <circleGeometry args={[0.072, 28]} />
        <meshStandardMaterial
          ref={circleMat}
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          roughness={0.15}
          metalness={0}
        />
      </mesh>

      {/* Rectangular notch — bottom of keyhole */}
      <mesh position={[0, -0.045, 0]}>
        <boxGeometry args={[0.052, 0.1, 0.004]} />
        <meshStandardMaterial
          ref={rectMat}
          color={color}
          emissive={color}
          emissiveIntensity={0.8}
          roughness={0.15}
          metalness={0}
        />
      </mesh>
    </group>
  );
}

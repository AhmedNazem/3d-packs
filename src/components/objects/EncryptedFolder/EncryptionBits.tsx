import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";

interface EncryptionBitsProps {
  color: string;
  animationIntensity: number;
}

// Static grid of tiny glowing data squares on the folder face — left and right of the lock.
export function EncryptionBits({ color, animationIntensity }: EncryptionBitsProps) {
  const bits = useMemo(() => {
    const positions: [number, number, number][] = [
      // Left column
      [-0.66, 0.34, 0.1],
      [-0.66, 0.14, 0.1],
      [-0.66, -0.06, 0.1],
      [-0.66, -0.26, 0.1],
      [-0.66, -0.46, 0.1],
      [-0.46, 0.24, 0.1],
      [-0.46, 0.04, 0.1],
      [-0.46, -0.16, 0.1],
      [-0.46, -0.36, 0.1],
      // Right column
      [0.66, 0.34, 0.1],
      [0.66, 0.14, 0.1],
      [0.66, -0.06, 0.1],
      [0.66, -0.26, 0.1],
      [0.66, -0.46, 0.1],
      [0.46, 0.24, 0.1],
      [0.46, 0.04, 0.1],
      [0.46, -0.16, 0.1],
      [0.46, -0.36, 0.1],
    ];
    // Spread phase offsets so they don't all pulse in sync
    const phases = positions.map((_, i) => i * 0.65);
    return { positions, phases };
  }, []);

  const meshRefs = useRef<(THREE.Mesh | null)[]>([]);

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * animationIntensity;
    meshRefs.current.forEach((mesh, i) => {
      if (!mesh) return;
      const mat = mesh.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 0.28 + Math.sin(t * 1.6 + bits.phases[i]) * 0.22;
    });
  });

  return (
    <group>
      {bits.positions.map((pos, i) => (
        <mesh
          key={i}
          position={pos}
          ref={(el) => {
            meshRefs.current[i] = el;
          }}
        >
          <boxGeometry args={[0.068, 0.068, 0.04]} />
          <meshStandardMaterial
            color={color}
            emissive={color}
            emissiveIntensity={0.4}
            roughness={0.1}
            metalness={0.3}
          />
        </mesh>
      ))}
    </group>
  );
}

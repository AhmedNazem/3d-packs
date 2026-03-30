import { useRef } from 'react';
import { RoundedBox } from '@react-three/drei';
import * as THREE from 'three';

/**
 * Professional tablet-style device body with a recessed screen area.
 * High-roughness matte bezel to reduce glare.
 */
export function DashboardFrame() {
  const frameRef = useRef<THREE.Mesh>(null);

  return (
    <group>
      {/* 1. Main Physical Body / Bezel (Dark Graphite Matte) */}
      <RoundedBox
        ref={frameRef}
        args={[2.6, 2.0, 0.2]} // Thick device
        radius={0.18}
        smoothness={12}
        position={[0, 0, 0]}
      >
        <meshStandardMaterial
          color="#1e293b" // Slate 800 - dark pro look
          roughness={0.4}
          metalness={0.1}
          envMapIntensity={0.5}
        />
      </RoundedBox>

      {/* 2. Recessed Screen Area (Obsidian Glass) */}
      <RoundedBox
        args={[2.3, 1.7, 0.05]}
        radius={0.1}
        position={[0, 0, 0.1]}
      >
        <meshStandardMaterial
          color="#020617" // Deep Obsidian Black
          roughness={0.4} // Anti-glare
          metalness={0.2}
          opacity={0.95}
          transparent
          envMapIntensity={0.2}
        />
      </RoundedBox>

      {/* 3. Subtle inner shadow to give "depth" to the recessed screen */}
      <mesh position={[0, 0, 0.08]}>
        <planeGeometry args={[2.32, 1.72]} />
        <meshBasicMaterial color="#000000" transparent opacity={0.2} />
      </mesh>
    </group>
  );
}

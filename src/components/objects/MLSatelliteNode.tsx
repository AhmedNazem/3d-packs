import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";

interface MLSatelliteNodeProps {
  position: [number, number, number];
  primaryColor: string;
  accentColor: string;
  iconType: "data" | "gear" | "chart" | "user";
  isSelected?: boolean;
  onClick?: () => void;
}

/**
 * ML Satellite Node: Volumetric Icon Cards with specific 3D glyphs.
 */
export function MLSatelliteNode({ position, primaryColor, accentColor, iconType, isSelected, onClick }: MLSatelliteNodeProps) {
  const meshRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    if (meshRef.current) {
        meshRef.current.position.y = Math.sin(t * 1.2 + position[0]) * 0.05;
        meshRef.current.rotation.x = Math.sin(t * 0.5) * 0.05;
        meshRef.current.rotation.z = Math.cos(t * 0.5) * 0.05;
    }
  });

  return (
    <group position={position} ref={meshRef} onClick={(e) => { e.stopPropagation(); onClick?.(); }}>
      {/* 1. Icon Card Base (Volumetric Glass/Metal) */}
      <RoundedBox args={[0.6, 0.6, 0.12]} radius={0.12} smoothness={4}>
        <meshStandardMaterial 
          color={isSelected ? "#1e293b" : "#0f172a"} 
          roughness={0.1} 
          metalness={0.8} 
          emissive={isSelected ? accentColor : "#000000"}
          emissiveIntensity={isSelected ? 0.3 : 0}
          transparent
          opacity={0.95}
        />
      </RoundedBox>

      {/* 2. Content Plate (Inner Glow) */}
      <mesh position={[0, 0, 0.04]}>
        <planeGeometry args={[0.48, 0.48]} />
        <meshStandardMaterial 
          color={primaryColor} 
          transparent 
          opacity={0.1} 
          metalness={1} 
          roughness={0} 
        />
      </mesh>

      {/* 3. 3D Symbol (Glyph) */}
      <group position={[0, 0, 0.08]}>
        {iconType === "user" && (
          <group position={[0, -0.05, 0]}>
             <mesh position={[0, 0.12, 0]}>
               <sphereGeometry args={[0.08, 16, 16]} />
               <meshStandardMaterial color="#ffffff" emissive={primaryColor} emissiveIntensity={2} toneMapped={false} />
             </mesh>
             <mesh position={[0, -0.05, 0]}>
               <sphereGeometry args={[0.15, 16, 16, 0, Math.PI * 2, 0, Math.PI / 2]} />
               <meshStandardMaterial color="#ffffff" emissive={primaryColor} emissiveIntensity={2} toneMapped={false} />
             </mesh>
          </group>
        )}
        {iconType === "gear" && (
          <mesh rotation={[Math.PI / 2, 0, 0]}>
            <torusGeometry args={[0.12, 0.04, 12, 32]} />
            <meshStandardMaterial color="#ffffff" emissive={primaryColor} emissiveIntensity={2} toneMapped={false} />
          </mesh>
        )}
        {iconType === "chart" && (
          <group position={[-0.12, -0.1, 0]}>
            {[0.1, 0.22, 0.15, 0.28].map((h, i) => (
              <mesh key={i} position={[i * 0.08, h / 2, 0]}>
                <boxGeometry args={[0.05, h, 0.02]} />
                <meshStandardMaterial color="#ffffff" emissive={isSelected ? accentColor : primaryColor} emissiveIntensity={2} toneMapped={false} />
              </mesh>
            ))}
          </group>
        )}
        {iconType === "data" && (
          <group position={[0, 0, 0]}>
            {[-0.12, 0, 0.12].map((y, i) => (
              <mesh key={i} position={[0, y, 0]}>
                <boxGeometry args={[0.3, 0.04, 0.01]} />
                <meshStandardMaterial color="#ffffff" emissive={primaryColor} emissiveIntensity={2} toneMapped={false} />
              </mesh>
            ))}
          </group>
        )}
      </group>

      {/* 4. Selection Border Glow */}
      {isSelected && (
        <mesh position={[0, 0, -0.01]}>
          <planeGeometry args={[0.7, 0.7]} />
          <meshBasicMaterial color={accentColor} transparent opacity={0.3} toneMapped={false} />
        </mesh>
      )}

      {/* 5. Connection Junction Dot */}
      <mesh position={[0, 0, -0.07]}>
        <sphereGeometry args={[0.03, 8, 8]} />
        <meshBasicMaterial color={primaryColor} toneMapped={false} />
      </mesh>
    </group>
  );
}

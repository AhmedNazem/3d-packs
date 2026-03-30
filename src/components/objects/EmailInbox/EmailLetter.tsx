import { useRef } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

interface EmailLetterProps {
  accentColor: string;
  animationIntensity: number;
}

export function EmailLetter({ accentColor, animationIntensity }: EmailLetterProps) {
  const letterRef = useRef<THREE.Group>(null);
  const badgeRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (!letterRef.current || !badgeRef.current) return;
    const t = state.clock.getElapsedTime();
    
    // Smooth sliding up and down from within the structured pocket
    // Front pocket lip is at y=0.3. Letter height is 1.6. Lower it down into the pocket, but don't hit the bottom floor.
    const yOffset = Math.sin(t * 1.5 * animationIntensity) * 0.2 + 0.2;
    letterRef.current.position.y = yOffset;

    // Badge pulsing (keep it flat on local Y, which is global Z due to rotation)
    const badgeScale = 1 + Math.sin(t * 4 * animationIntensity) * 0.15;
    badgeRef.current.scale.set(badgeScale, 1, badgeScale);
  });

  return (
    <group ref={letterRef} position={[0, 0, 0]}>
      {/* Glossy White Card Body */}
      <RoundedBox args={[2.5, 1.6, 0.06]} radius={0.04} smoothness={4}>
        <meshPhysicalMaterial
          color="#ffffff"
          roughness={0.15}
          clearcoat={0.8}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>

      {/* UI Element: Mock Avatar Circle */}
      <mesh position={[-0.8, 0.4, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.25, 0.25, 0.04, 32]} />
        <meshStandardMaterial color="#e2e8f0" />
      </mesh>

      {/* UI Element: Mock Text Lines (Dark grey HR lines) */}
      <RoundedBox args={[1.2, 0.05, 0.02]} radius={0.02} position={[0.1, 0.5, 0.04]}>
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </RoundedBox>
      <RoundedBox args={[0.9, 0.05, 0.02]} radius={0.02} position={[-0.05, 0.3, 0.04]}>
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </RoundedBox>
      <RoundedBox args={[2.0, 0.05, 0.02]} radius={0.02} position={[0, -0.1, 0.04]}>
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </RoundedBox>
      <RoundedBox args={[1.6, 0.05, 0.02]} radius={0.02} position={[-0.2, -0.3, 0.04]}>
        <meshStandardMaterial color="#475569" roughness={0.5} />
      </RoundedBox>

      {/* Unread Message Notification Badge (Flattened disc) */}
      <mesh ref={badgeRef} position={[1.15, 0.65, 0.04]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.2, 0.2, 0.04, 32]} />
        <meshPhysicalMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={0.8}
          roughness={0.1}
          clearcoat={1.0}
        />
      </mesh>
    </group>
  );
}

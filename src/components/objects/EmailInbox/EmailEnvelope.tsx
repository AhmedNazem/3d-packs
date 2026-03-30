import { useRef } from "react";
import * as THREE from "three";
import { RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

interface EmailEnvelopeProps {
  primaryColor: string;
  animationIntensity: number;
}

export function EmailEnvelope({ primaryColor, animationIntensity }: EmailEnvelopeProps) {
  const envelopeRef = useRef<THREE.Group>(null);

  useFrame((state) => {
    if (!envelopeRef.current) return;
    const t = state.clock.getElapsedTime();
    const scaleBreath = 1 + Math.sin(t * 2 * animationIntensity) * 0.01;
    envelopeRef.current.scale.set(scaleBreath, scaleBreath, scaleBreath);
  });

  const material = (
    <meshPhysicalMaterial
      color={primaryColor}
      roughness={0.15}
      metalness={0.05}
      clearcoat={1.0}
      clearcoatRoughness={0.1}
      transmission={0.1} // Slight depth
    />
  );

  return (
    <group ref={envelopeRef}>
      {/* Back Plate */}
      <RoundedBox args={[2.8, 1.8, 0.1]} radius={0.04} smoothness={4} position={[0, 0, -0.15]}>
        {material}
      </RoundedBox>

      {/* Front Pocket Plate */}
      <RoundedBox args={[2.8, 1.2, 0.1]} radius={0.04} smoothness={4} position={[0, -0.3, 0.15]}>
        {material}
      </RoundedBox>

      {/* Left Wall */}
      <RoundedBox args={[0.1, 1.2, 0.2]} radius={0.04} smoothness={4} position={[-1.35, -0.3, 0]}>
        {material}
      </RoundedBox>

      {/* Right Wall */}
      <RoundedBox args={[0.1, 1.2, 0.2]} radius={0.04} smoothness={4} position={[1.35, -0.3, 0]}>
        {material}
      </RoundedBox>

      {/* Bottom Wall */}
      <RoundedBox args={[2.6, 0.1, 0.2]} radius={0.04} smoothness={4} position={[0, -0.85, 0]}>
        {material}
      </RoundedBox>

      {/* Top Open Flap (Diamond intersected with backplate) */}
      <RoundedBox
        args={[1.98, 1.98, 0.1]}
        radius={0.05}
        smoothness={4}
        position={[0, 0.6, -0.22]}
        rotation={[-0.2, 0, Math.PI / 4]}
      >
        {material}
      </RoundedBox>
    </group>
  );
}

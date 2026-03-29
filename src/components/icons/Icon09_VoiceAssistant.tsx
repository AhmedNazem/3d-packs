import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { MicProfessionalHead } from "../objects/MicProfessionalHead";
import { MicStudioStand } from "../objects/MicStudioStand";

/**
 * Icon 09: Voice Assistant
 * Premium studio microphone model with radiating holographic sound waves.
 */
export function Icon09_VoiceAssistant({
  primaryColor = "#0ea5e9",
  accentColor = "#d946ef",
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const micHeadRef = useRef<THREE.Group>(null);
  const micBaseRef = useRef<THREE.Mesh | null>(null);
  const waveRefs = useRef<(THREE.Mesh | null)[]>([]);
  const reducedMotion = useReducedMotion();

  const waveIndices = [0, 1, 2, 3];
  const waveCount = waveIndices.length;

  useFrame((state) => {
    const t = state.clock.elapsedTime * animationIntensity;
    if (reducedMotion) return;

    // 1. Microphone Listen Tilt/Wobble
    if (micHeadRef.current) {
      micHeadRef.current.rotation.x = Math.sin(t * 1.8) * 0.08;
      micHeadRef.current.rotation.z = Math.cos(t * 1.4) * 0.04;
    }

    // 2. Internal Breathing Pulse
    if (micBaseRef.current) {
      const mat = micBaseRef.current.material as THREE.MeshStandardMaterial;
      mat.emissiveIntensity = 1 + (Math.sin(t * 3) + 1) * 1.25;
    }

    // 3. Organic Radiating Waves
    waveRefs.current.forEach((mesh, i) => {
      if (mesh) {
        const progress = (t * 0.7 + i * (1 / waveCount)) % 1;
        const waveScale = 1 + progress * 1.8 + Math.sin(t * 4 + i) * 0.08;
        mesh.scale.setScalar(waveScale);

        const opacity = Math.sin(Math.PI * (1 - progress)) * 0.7;
        const mat = mesh.material as THREE.MeshStandardMaterial;
        mat.opacity = opacity;
        mat.emissiveIntensity = 4 + opacity * 10;
        mesh.visible = true;
      }
    });
  });

  return (
    <group scale={scale} position={[0, -0.2 * scale, 0]}>
      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={0.25}
        floatIntensity={0.6}
      >
        <group position={[0, 0.55, 0]} ref={micHeadRef}>
          {/* Enhanced Professional Mic Head */}
          <MicProfessionalHead
            primaryColor={primaryColor}
            accentColor={accentColor}
            micBaseRef={micBaseRef}
          />

          {/* Radiating Sound Waves */}
          <group position={[0, 0.7, 0]}>
            {waveIndices.map((i) => (
              <mesh
                key={i}
                ref={(el) => (waveRefs.current[i] = el)}
                rotation={[Math.PI / 2, 0, 0]}
              >
                <torusGeometry args={[0.7, 0.012, 16, 64]} />
                <meshStandardMaterial
                  color={accentColor}
                  emissive={accentColor}
                  transparent
                  opacity={0}
                  toneMapped={false}
                />
              </mesh>
            ))}
          </group>

          {/* Chrome Studio Hardware Stand */}
          <MicStudioStand />
        </group>
      </Float>

      <BasePlatform
        primaryColor={primaryColor}
        accentColor={accentColor}
        animationIntensity={animationIntensity}
      />
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.45}
        scale={6}
        blur={2}
        far={2}
        resolution={256}
        color={primaryColor}
      />
    </group>
  );
}

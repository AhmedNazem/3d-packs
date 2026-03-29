import { useRef, useMemo } from "react";
import { useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBox, Float } from "@react-three/drei";

import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { createMachineLearningMaterial } from "../../shaders/MachineLearningShader";
import { BasePlatform } from "../objects/BasePlatform";
import { generateMachineLearningBrain } from "../../lib/machineLearningLogic";

/**
 * Icon 06: Machine Learning Flow (The AI Brain)
 * A premium split-brain icon representing the fusion of hardware and organic intelligence.
 * Left: Logic Circuits | Right: Neural Connections
 */
export function Icon06_MachineLearning({
  primaryColor = "#0ea5e9", // Cyan
  accentColor = "#d946ef", // Magenta/Purple
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const circuitRef = useRef<THREE.LineSegments>(null);
  const neuralRef = useRef<THREE.LineSegments>(null);
  const binaryRef = useRef<THREE.Mesh>(null);
  const coreRef = useRef<THREE.Mesh>(null);
  const { viewport } = useThree();
  const reducedMotion = useReducedMotion();

  // 1. Initialize Shaders & Geometry
  const circuitMat = useMemo(() => createMachineLearningMaterial(primaryColor, accentColor, "circuit"), [primaryColor, accentColor]);
  const neuralMat = useMemo(() => createMachineLearningMaterial(primaryColor, accentColor, "neural"), [primaryColor, accentColor]);
  const binaryMat = useMemo(() => createMachineLearningMaterial(primaryColor, accentColor, "binary"), [primaryColor, accentColor]);
  const { circuitGeo, neuralGeo, nodePositions, icPositions } = useMemo(() => generateMachineLearningBrain(), []);

  // 2. Animation Loop
  useFrame((state) => {
    const t = state.clock.elapsedTime * animationIntensity;

    if (circuitRef.current) (circuitRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = t;
    if (neuralRef.current) (neuralRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = t;
    if (binaryRef.current) (binaryRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = t;

    // Core pulse & glow
    if (coreRef.current) {
      const s = 1 + Math.sin(t * 3) * 0.05;
      coreRef.current.scale.set(s, s, s);
      const mat = (coreRef.current.children[0] as THREE.Mesh).material as THREE.MeshStandardMaterial;
      if (mat) mat.emissiveIntensity = 2 + Math.sin(t * 5) * 1.5;
    }

    // Dynamic floating
    if (groupRef.current && !reducedMotion) {
      groupRef.current.rotation.y = Math.sin(t * 0.4) * 0.12;
      groupRef.current.position.y = Math.sin(t * 0.8) * 0.08;
    }
  });

  return (
    <group scale={scale} position={[0, -0.2 * scale, 0]}>
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.2} floatIntensity={0.3}>
        <group ref={groupRef}>
          {/* Central Processor Core */}
          <group ref={coreRef} position={[0, 0, 0]}>
            <RoundedBox args={[0.55, 0.55, 0.25]} radius={0.1}>
              <meshStandardMaterial color={primaryColor} emissive={primaryColor} emissiveIntensity={2} roughness={0.1} metalness={0.9} />
            </RoundedBox>
            <RoundedBox args={[0.6, 0.6, 0.3]} radius={0.12}>
              <meshPhysicalMaterial transparent opacity={0.3} transmission={0.9} thickness={0.5} roughness={0} />
            </RoundedBox>
          </group>

          {/* Left Side: Logic Circuits */}
          <lineSegments ref={circuitRef} geometry={circuitGeo}>
            <primitive object={circuitMat} attach="material" />
          </lineSegments>

          {/* Right Side: Neural Network */}
          <lineSegments ref={neuralRef} geometry={neuralGeo}>
            <primitive object={neuralMat} attach="material" />
          </lineSegments>

          {/* Connection Nodes */}
          {nodePositions.map((pos, i) => (
            <mesh key={`node-${i}`} position={pos}>
              <icosahedronGeometry args={[0.04, 1]} />
              <meshStandardMaterial color={pos[0] < 0 ? primaryColor : accentColor} emissive={pos[0] < 0 ? primaryColor : accentColor} emissiveIntensity={3} toneMapped={false} />
            </mesh>
          ))}

          {/* IC Chips on Circuit side */}
          {icPositions.map((pos, i) => (
            <mesh key={`ic-${i}`} position={pos}>
              <boxGeometry args={[0.12, 0.08, 0.08]} />
              <meshStandardMaterial color="#1e293b" emissive={primaryColor} emissiveIntensity={0.5} roughness={0.2} />
            </mesh>
          ))}
        </group>
      </Float>

      {/* Digital Binary Backdrop */}
      <mesh ref={binaryRef} position={[0, 0.2, -3.5]}>
        <planeGeometry args={[viewport.width * 2, viewport.height * 2]} />
        <primitive object={binaryMat} attach="material" />
      </mesh>

      <BasePlatform primaryColor={primaryColor} accentColor={accentColor} animationIntensity={animationIntensity} />
    </group>
  );
}

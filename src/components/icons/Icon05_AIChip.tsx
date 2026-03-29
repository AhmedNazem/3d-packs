import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBox, Float, Text } from "@react-three/drei";

import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { createChipDataMaterial } from "../../shaders/ChipDataShader";
import { BasePlatform } from "../objects/BasePlatform";

/**
 * Icon 05: AI Chip
 * A high-performance monolithic processor with glowing pins and data activity.
 */
export function Icon05_AIChip({
  primaryColor = "#0ea5e9",
  accentColor = "#d946ef",
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const meshRef = useRef<THREE.Group>(null);
  const pinsRef = useRef<THREE.InstancedMesh>(null);
  const reducedMotion = useReducedMotion();
  const tempObject = useMemo(() => new THREE.Object3D(), []);

  // 1. Materials
  const substrateMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#0f172a",
    roughness: 0.3,
    metalness: 0.8,
  }), []);

  const ihsMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: primaryColor,
    roughness: 0.1,
    metalness: 0.9,
    envMapIntensity: 2,
  }), [primaryColor]);

  const pinMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 2,
    toneMapped: false,
  }), [accentColor]);

  const dataMatRef = useRef<THREE.ShaderMaterial>(null);

  const dataMat = useMemo(
    () => createChipDataMaterial(primaryColor, accentColor),
    [primaryColor, accentColor]
  );

  // 2. Pin Positions (48 pins: 12 per side)
  const pinPositions = useMemo(() => {
    const pos: [number, number, number][] = [];
    const step = 1.4 / 11; // Spread across 1.4 units
    
    // X-axis sides
    for (let i = 0; i < 12; i++) {
        const offset = -0.7 + i * step;
        pos.push([0.9, -0.05, offset]); // Right
        pos.push([-0.9, -0.05, offset]); // Left
    }
    // Z-axis sides
    for (let i = 0; i < 12; i++) {
        const offset = -0.7 + i * step;
        pos.push([offset, -0.05, 0.9]); // Front
        pos.push([offset, -0.05, -0.9]); // Back
    }
    return pos;
  }, []);

  // 3. Animation Loop
  useFrame((state) => {
    const t = state.clock.elapsedTime * animationIntensity;
    
    // Update data activity shader
    if (dataMatRef.current) {
        dataMatRef.current.uniforms.uTime.value = t;
    }

    // Animate pins pulsing
    if (pinsRef.current && !reducedMotion) {
        pinPositions.forEach((pos, i) => {
            const phase = i * 0.1 + t * 2.0;
            const pulse = (Math.sin(phase) + 1) / 2;
            tempObject.position.set(pos[0], pos[1], pos[2]);
            tempObject.scale.set(1, 1 + pulse * 0.5, 1);
            tempObject.updateMatrix();
            pinsRef.current!.setMatrixAt(i, tempObject.matrix);
        });
        pinsRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -0.2 * scale, 0]} scale={scale}>
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.2} floatIntensity={0.4}>
        <group ref={meshRef}>
          {/* Substrate */}
          <RoundedBox args={[1.8, 0.2, 1.8]} radius={0.08} smoothness={4}>
            <primitive object={substrateMat} attach="material" />
          </RoundedBox>

          {/* Data Activity Layer (Top of substrate) */}
          <mesh position={[0, 0.101, 0]} rotation={[-Math.PI / 2, 0, 0]}>
            <planeGeometry args={[1.7, 1.7]} />
            <primitive object={dataMat} attach="material" ref={dataMatRef} />
          </mesh>

          {/* Heat Spreader (IHS) */}
          <RoundedBox args={[1.1, 0.15, 1.1]} radius={0.1} smoothness={4} position={[0, 0.15, 0]}>
            <primitive object={ihsMat} attach="material" />
          </RoundedBox>

          {/* AI Logo on IHS */}
          <Text
            position={[0, 0.23, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.45}
            fontWeight={900}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            AI
          </Text>

          {/* Pins */}
          <instancedMesh 
            ref={pinsRef} 
            args={[new THREE.CylinderGeometry(0.015, 0.015, 0.1, 8), pinMat, 48]} 
          />
        </group>
      </Float>

      <BasePlatform 
        primaryColor={primaryColor} 
        accentColor={accentColor} 
        animationIntensity={animationIntensity}
      />
    </group>
  );
}

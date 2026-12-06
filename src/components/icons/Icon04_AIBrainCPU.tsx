import { Suspense, useLayoutEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Float, RoundedBox, Text } from "@react-three/drei";

import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { createCircuitFlowMaterial } from "../../shaders/CircuitFlowShader";
import { createChipTraces } from "../../lib/chipTraces";
import { BasePlatform } from "../objects/BasePlatform";

/**
 * Icon 04: AI CPU
 * A satin processor with a colored rim. Twelve traces fan out to flat contact pads.
 */
export function Icon04_AIBrainCPU({
  primaryColor = "#0ea5e9",
  accentColor = "#d946ef",
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const pulseRef = useRef<THREE.LineSegments>(null);
  const tracesRef = useRef<THREE.InstancedMesh>(null);
  const padsRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  const { pulseGeometry, pads, segments } = useMemo(() => createChipTraces(), []);
  const pulseMaterial = useMemo(
    () => createCircuitFlowMaterial(primaryColor, accentColor),
    [primaryColor, accentColor],
  );

  useLayoutEffect(() => {
    const traces = tracesRef.current;
    if (!traces) return;
    segments.forEach((matrix, i) => traces.setMatrixAt(i, matrix));
    traces.instanceMatrix.needsUpdate = true;
  }, [segments]);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime * animationIntensity;
    if (pulseRef.current) {
      (pulseRef.current.material as THREE.ShaderMaterial).uniforms.uTime.value = t;
    }
    padsRef.current?.children.forEach((pad, i) => {
      const size = 1 + Math.sin(t * 2.5 + i * 0.9) * 0.15;
      pad.scale.set(size, 1, size);
    });
  });

  return (
    <group position={[0, -0.2 * scale, 0]} scale={scale}>
      <Float speed={reducedMotion ? 0 : 2} rotationIntensity={0.15} floatIntensity={0.4}>
        {/* Colored rim, visible as a thin frame around the darker lid */}
        <RoundedBox args={[1.5, 0.2, 1.5]} radius={0.08} smoothness={4} castShadow>
          <meshStandardMaterial color={primaryColor} roughness={0.35} metalness={0.2} />
        </RoundedBox>
        <RoundedBox args={[1.32, 0.2, 1.32]} radius={0.08} smoothness={4} position={[0, 0.09, 0]}>
          <meshStandardMaterial color="#111c33" roughness={0.6} metalness={0.2} />
        </RoundedBox>

        <Suspense fallback={null}>
          <Text
            position={[0, 0.2, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.68}
            fontWeight={700}
            color={accentColor}
            anchorX="center"
            anchorY="middle"
          >
            AI
          </Text>
        </Suspense>

        {/* Solid traces, with light pulses drawn just above them */}
        <instancedMesh ref={tracesRef} args={[undefined, undefined, segments.length]} frustumCulled={false}>
          <boxGeometry args={[1, 1, 1]} />
          <meshStandardMaterial color={primaryColor} roughness={0.4} metalness={0.3} />
        </instancedMesh>
        <lineSegments ref={pulseRef} geometry={pulseGeometry} position={[0, 0.025, 0]}>
          <primitive object={pulseMaterial} attach="material" />
        </lineSegments>

        <group ref={padsRef}>
          {pads.map((position, i) => (
            <mesh key={i} position={position}>
              <cylinderGeometry args={[0.09, 0.09, 0.07, 24]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={0.5}
                roughness={0.3}
              />
            </mesh>
          ))}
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

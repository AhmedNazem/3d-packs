import { useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Float, RoundedBox } from "@react-three/drei";

import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { createLearningFlow } from "../../lib/learningFlow";
import { BasePlatform } from "../objects/BasePlatform";

/**
 * Icon 06: Machine Learning Flow
 * Data blocks on the left feed a model core, which sends results out to the right.
 */
export function Icon06_MachineLearning({
  primaryColor = "#0ea5e9",
  accentColor = "#d946ef",
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const coreRef = useRef<THREE.Group>(null);
  const pulsesRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();
  const branches = useMemo(() => createLearningFlow(), []);

  useFrame(({ clock }) => {
    if (reducedMotion) return;
    const t = clock.elapsedTime * animationIntensity;
    coreRef.current?.scale.setScalar(1 + Math.sin(t * 2) * 0.03);
    pulsesRef.current?.children.forEach((pulse, i) => {
      branches[i].curve.getPoint((t * 0.45 + i * 0.27) % 1, pulse.position);
    });
  });

  return (
    <group scale={scale} position={[0, -0.2 * scale, 0]}>
      <Float speed={reducedMotion ? 0 : 1.5} rotationIntensity={0.15} floatIntensity={0.3}>
        <group position={[0, 0.3, 0]}>
          <group ref={coreRef}>
            <RoundedBox args={[0.8, 0.8, 0.5]} radius={0.16} smoothness={6} castShadow>
              <meshStandardMaterial color={primaryColor} roughness={0.25} metalness={0.1} />
            </RoundedBox>
            <RoundedBox args={[0.52, 0.52, 0.1]} radius={0.05} smoothness={4} position={[0, 0, 0.23]}>
              <meshStandardMaterial color="#0f172a" roughness={0.5} />
            </RoundedBox>
            <mesh position={[0, 0, 0.3]}>
              <sphereGeometry args={[0.13, 32, 32]} />
              <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.7} />
            </mesh>
          </group>

          {branches.map(({ curve, end, isInput }, i) => {
            const color = isInput ? primaryColor : accentColor;
            return (
              <group key={i}>
                <mesh>
                  <tubeGeometry args={[curve, 32, 0.022, 8, false]} />
                  <meshStandardMaterial color={color} roughness={0.4} />
                </mesh>
                {isInput ? (
                  <RoundedBox args={[0.24, 0.24, 0.24]} radius={0.05} smoothness={4} position={end} castShadow>
                    <meshStandardMaterial color={color} roughness={0.25} metalness={0.1} />
                  </RoundedBox>
                ) : (
                  <mesh position={end} castShadow>
                    <sphereGeometry args={[0.14, 32, 32]} />
                    <meshStandardMaterial color={color} roughness={0.25} metalness={0.1} />
                  </mesh>
                )}
              </group>
            );
          })}

          {/* Data moving along each branch */}
          <group ref={pulsesRef}>
            {branches.map(({ curve }, i) => (
              <mesh key={i} position={curve.getPoint(0.5)}>
                <sphereGeometry args={[0.05, 16, 16]} />
                <meshStandardMaterial color="#ffffff" emissive="#ffffff" emissiveIntensity={0.6} />
              </mesh>
            ))}
          </group>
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

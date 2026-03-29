import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { Float, ContactShadows } from "@react-three/drei";
import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { BasePlatform } from "../objects/BasePlatform";
import { createGearShape } from "../../lib/geometries/gear";

/**
 * Icon 08: Automation Gear
 * Features a primary rotating gear meshed with a smaller secondary gear,
 * with a glowing AI core in the center of the main gear.
 */
export function Icon08_AutomationGear({
  primaryColor = "#0ea5e9", // Cyan/Blue
  accentColor = "#d946ef", // Magenta/Purple
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const mainGearRef = useRef<THREE.Group>(null);
  const subGearRef = useRef<THREE.Group>(null);
  const aiCoreRef = useRef<THREE.Mesh>(null);
  const reducedMotion = useReducedMotion();

  // Pre-calculate gear shapes for performance
  const mainGearShape = useMemo(() => createGearShape(0.7, 0.9, 12, 0.3), []);
  const subGearShape = useMemo(() => createGearShape(0.4, 0.55, 8, 0.15), []);

  const extrudeSettings = {
    steps: 1,
    depth: 0.25,
    bevelEnabled: true,
    bevelThickness: 0.05,
    bevelSize: 0.05,
    bevelSegments: 4,
  };

  useFrame((state) => {
    const t = state.clock.elapsedTime * animationIntensity;

    if (!reducedMotion) {
      // 1. Synchronized Gear Rotations
      // Main gear rotates CW, sub gear CCW (meshed)
      // Gear ratio logic: main teeth (12) / sub teeth (8) = 1.5 ratio
      if (mainGearRef.current) {
        mainGearRef.current.rotation.z = -t * 0.8;
      }
      if (subGearRef.current) {
        // Offset rotation to mesh correctly and rotate proportionally
        subGearRef.current.rotation.z = t * 0.8 * 1.5 + Math.PI / 8;
      }

      // 2. AI Core Breathing Pulse
      if (aiCoreRef.current) {
        const pulse = (Math.sin(t * 3) + 1) * 0.5;
        const mat = aiCoreRef.current.material as THREE.MeshStandardMaterial;
        mat.emissiveIntensity = 4 + pulse * 6;
        aiCoreRef.current.scale.setScalar(1 + pulse * 0.05);
      }
    }
  });

  return (
    <group scale={scale} position={[0, -0.2 * scale, 0]}>
      {/* Dynamic Floating Container */}
      <Float
        speed={reducedMotion ? 0 : 2}
        rotationIntensity={0.2}
        floatIntensity={0.5}
      >
        <group position={[0, 0.5, 0]}>
          {/* Main Gear (Center) */}
          <group ref={mainGearRef} position={[0, 0, 0]}>
            <mesh rotation={[0, 0, 0]}>
              <extrudeGeometry args={[mainGearShape, extrudeSettings]} />
              <meshPhysicalMaterial
                color={primaryColor}
                roughness={0.2}
                metalness={0.4}
                clearcoat={1}
                clearcoatRoughness={0.1}
                transparent
                opacity={0.9}
              />
            </mesh>

            {/* AI Core (Inside Main Gear) */}
            <mesh ref={aiCoreRef} position={[0, 0, 0.125]}>
              <sphereGeometry args={[0.22, 32, 32]} />
              <meshStandardMaterial
                color={accentColor}
                emissive={accentColor}
                emissiveIntensity={5}
                toneMapped={false}
              />
            </mesh>

            {/* Glowing Ring around AI Core */}
            <mesh position={[0, 0, 0.125]}>
              <torusGeometry args={[0.26, 0.02, 16, 64]} />
              <meshBasicMaterial color={accentColor} toneMapped={false} />
            </mesh>
          </group>

          {/* Secondary Sub-Gear (Top-Right Meshed) */}
          <group ref={subGearRef} position={[1.05, 0.35, 0]}>
            <mesh rotation={[0, 0, 0]}>
              <extrudeGeometry args={[subGearShape, extrudeSettings]} />
              <meshPhysicalMaterial
                color={accentColor}
                roughness={0.2}
                metalness={0.4}
                clearcoat={1}
                clearcoatRoughness={0.1}
                transparent
                opacity={0.8}
              />
            </mesh>
          </group>

          {/* Subtle Connection Axles */}
          <mesh position={[0, 0, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.4, 32]} />
            <meshStandardMaterial color="#2d3748" roughness={0.5} />
          </mesh>
          <mesh position={[1.05, 0.35, -0.1]} rotation={[Math.PI / 2, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 0.4, 32]} />
            <meshStandardMaterial color="#2d3748" roughness={0.5} />
          </mesh>
        </group>
      </Float>

      {/* Standard Base Platform */}
      <BasePlatform
        primaryColor={primaryColor}
        accentColor={accentColor}
        animationIntensity={animationIntensity}
      />

      {/* Ground Contact Shadows */}
      <ContactShadows
        position={[0, -1.2, 0]}
        opacity={0.4}
        scale={6}
        blur={2}
        far={2}
        resolution={256}
        color={primaryColor}
      />
    </group>
  );
}

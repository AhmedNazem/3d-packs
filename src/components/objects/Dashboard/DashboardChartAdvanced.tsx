import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import * as THREE from "three";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface DashboardChartAdvancedProps {
  primaryColor?: string;
  accentColor: string;
  animationIntensity?: number;
}

/**
 * Advanced 3D charts for a professional dashboard look.
 * Includes a volumetric area chart and grouped bars.
 * Bars are bottom-anchored so they never overflow the widget container.
 */
export function DashboardChartAdvanced({
  primaryColor = "#0ea5e9",
  accentColor,
  animationIntensity = 1,
}: DashboardChartAdvancedProps) {
  const reducedMotion = useReducedMotion();
  const areaRef = useRef<THREE.Group>(null);

  // Individual ref declarations — satisfies Rules of Hooks (no array-wrapped calls)
  const barRef0 = useRef<THREE.Group>(null);
  const barRef1 = useRef<THREE.Group>(null);
  const barsRef = [barRef0, barRef1];

  useFrame((state) => {
    if (reducedMotion) return;
    const t = state.clock.elapsedTime * animationIntensity;

    if (areaRef.current) {
      areaRef.current.scale.y = 1 + Math.sin(t) * 0.05;
      areaRef.current.position.y = Math.sin(t) * 0.02 - 0.01;
    }

    // Subtle vertical bob only — NO scale.y, so bars never resize outside the container
    barsRef.forEach((ref, i) => {
      if (ref.current) {
        ref.current.position.y = Math.sin(t * 1.1 + i * 1.4) * 0.012;
      }
    });
  });

  // Bar heights — kept well within the widget container (max 0.60)
  // gi=0 → accentH 0.50, mutedH 0.30
  // gi=1 → accentH 0.60, mutedH 0.38
  const barData = [
    { accentH: 0.5, mutedH: 0.3 },
    { accentH: 0.6, mutedH: 0.38 },
  ];

  return (
    <group position={[0.1, 0, 0.12]}>
      {/* 1. Background grid — tinted with primaryColor */}
      <group position={[0, 0, -0.01]}>
        {[0, 0.25, 0.5].map((y, i) => (
          <mesh key={i} position={[0, y - 0.2, 0]}>
            <planeGeometry args={[1.6, 0.005]} />
            <meshBasicMaterial
              color={primaryColor}
              transparent
              opacity={0.12}
            />
          </mesh>
        ))}
        {[-0.8, -0.4, 0, 0.4, 0.8].map((x, i) => (
          <mesh key={i} position={[x, 0, 0]}>
            <planeGeometry args={[0.005, 0.8]} />
            <meshBasicMaterial
              color={primaryColor}
              transparent
              opacity={0.08}
            />
          </mesh>
        ))}
      </group>

      {/* 2. Volumetric area chart */}
      <group ref={areaRef} position={[-0.3, 0.1, 0]}>
        {/* Fill volume */}
        <mesh position={[0, -0.15, 0]}>
          <boxGeometry args={[1.0, 0.35, 0.04]} />
          <meshStandardMaterial
            color={accentColor}
            transparent
            opacity={0.2}
            roughness={0.4}
            metalness={0.1}
          />
        </mesh>
        {/* Glowing top line */}
        <mesh position={[0, 0.025, 0]}>
          <boxGeometry args={[1.0, 0.03, 0.05]} />
          <meshStandardMaterial
            color={accentColor}
            emissive={accentColor}
            emissiveIntensity={0.5}
          />
        </mesh>
        {/* Data nodes */}
        {[-0.4, -0.1, 0.2, 0.4].map((x, i) => (
          <mesh key={i} position={[x, 0.025, 0.04]}>
            <sphereGeometry args={[0.04, 16, 16]} />
            <meshStandardMaterial
              color="#ffffff"
              emissive={accentColor}
              emissiveIntensity={1.2}
            />
          </mesh>
        ))}
      </group>

      {/* 3. Grouped bars — right-side widget */}
      <group position={[0.65, 0.05, 0]}>
        {/* Widget background card */}
        <RoundedBox
          args={[0.55, 0.85, 0.02]}
          radius={0.06}
          position={[0, -0.05, -0.01]}
        >
          <meshStandardMaterial
            color="#1e293b"
            transparent
            opacity={0.3}
            roughness={0.4}
          />
        </RoundedBox>

        {/*
          Bars are bottom-anchored at the container floor (y = -0.36 in widget space).
          Each bar mesh has position.y = height/2 so its bottom sits at y=0 of this group.
          Max top in widget space = -0.36 + 0.60 = +0.24 vs container top +0.375 → safe.
          Bob animation moves the group ±0.012 → max top = +0.252 → still inside. ✅
        */}
        <group position={[-0.1, -0.36, 0]}>
          {barData.map(({ accentH, mutedH }, gi) => (
            <group key={gi} ref={barsRef[gi]} position={[gi * 0.22, 0, 0]}>
              {/* Accent bar — grows upward from y=0 */}
              <RoundedBox
                args={[0.08, accentH, 0.04]}
                radius={0.03}
                position={[-0.045, accentH / 2, 0]}
              >
                <meshStandardMaterial
                  color={accentColor}
                  emissive={accentColor}
                  emissiveIntensity={0.15}
                  roughness={0.3}
                  metalness={0.2}
                />
              </RoundedBox>
              {/* Muted comparison bar — grows upward from y=0 */}
              <RoundedBox
                args={[0.08, mutedH, 0.04]}
                radius={0.03}
                position={[0.045, mutedH / 2, 0]}
              >
                <meshStandardMaterial color="#475569" roughness={0.4} />
              </RoundedBox>
            </group>
          ))}
        </group>
      </group>
    </group>
  );
}

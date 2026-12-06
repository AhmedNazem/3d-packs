import { useRef } from "react";
import * as THREE from "three";
import { RoundedBox, Text } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";

interface CalendarGridProps {
  accentColor: string;
  animationIntensity?: number;
}

export function CalendarGrid({
  accentColor,
  animationIntensity = 1,
}: CalendarGridProps) {
  const highlightRef = useRef<THREE.Group>(null);

  const cols = 7; // Sunday to Saturday
  const spacingX = 0.27;
  const spacingY = 0.27;
  const startX = -((cols - 1) * spacingX) / 2;
  const startY = 0.54;

  // Dynamically calculate the days in the current month and starting day
  const currentDate = new Date();
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();

  // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  const startDayOffset = new Date(year, month, 1).getDay();
  // Getting the 0th day of the NEXT month gives the last day of the CURRENT month
  const daysInMonth = new Date(year, month + 1, 0).getDate();

  // Some months span 6 weeks, for example a 31-day month that starts on a Saturday.
  const rows = Math.max(5, Math.ceil((startDayOffset + daysInMonth) / cols));

  // Dynamically highlight today's real date!
  const today = new Date().getDate();
  const highlightIndex = today + startDayOffset - 1;

  useFrame((state) => {
    if (!highlightRef.current) return;
    const t = state.clock.getElapsedTime();
    const zOffset = Math.sin(t * 3.5) * 0.05 * animationIntensity;
    highlightRef.current.position.z = 0.08 + zOffset;
    highlightRef.current.rotation.z =
      Math.sin(t * 2) * 0.03 * animationIntensity;
  });

  const slots = Array.from({ length: cols * rows }).map((_, i) => {
    const isHighlighted = i === highlightIndex;
    const isActiveMonth =
      i >= startDayOffset && i < startDayOffset + daysInMonth;
    const dayNumber = isActiveMonth ? (i - startDayOffset + 1).toString() : "";

    const row = Math.floor(i / cols);
    const col = i % cols;
    const x = startX + col * spacingX;
    const y = startY - row * spacingY;

    if (isHighlighted && isActiveMonth) {
      return (
        <group key={i} ref={highlightRef} position={[x, y, 0.08]}>
          <RoundedBox
            args={[0.22, 0.22, 0.1]}
            radius={0.05}
            smoothness={4}
            position={[0, 0, 0]}
            castShadow
            receiveShadow
          >
            <meshPhysicalMaterial
              color={accentColor}
              roughness={0.1}
              metalness={0.2}
              emissive={accentColor}
              emissiveIntensity={0.6}
              envMapIntensity={1.5}
              clearcoat={0.8}
              clearcoatRoughness={0.1}
            />
          </RoundedBox>
          <Text
            position={[0, 0, 0.06]}
            fontSize={0.1}
            color="#ffffff"
            anchorX="center"
            anchorY="middle"
          >
            {dayNumber}
          </Text>
        </group>
      );
    }

    return (
      <group key={i} position={[x, y, 0.02]}>
        <RoundedBox
          args={[0.2, 0.2, 0.04]}
          radius={0.04}
          smoothness={4}
          position={[0, 0, 0]}
          castShadow
          receiveShadow
        >
          {isActiveMonth ? (
            <meshStandardMaterial
              color="#334155"
              roughness={0.4}
              metalness={0.1}
            />
          ) : (
            <meshStandardMaterial
              color="#475569"
              roughness={0.6}
              opacity={0.2}
              transparent
            />
          )}
        </RoundedBox>
        {isActiveMonth && (
          <Text
            position={[0, 0, 0.03]}
            fontSize={0.09}
            color="#f8fafc"
            anchorX="center"
            anchorY="middle"
          >
            {dayNumber}
          </Text>
        )}
      </group>
    );
  });

  const dayNames = ["S", "M", "T", "W", "T", "F", "S"];

  return (
    <group position={[0, -0.4, 0.04]}>
      {/* Weekday indicators */}
      {dayNames.map((d, i) => (
        <Text
          key={`header-${i}`}
          position={[startX + i * spacingX, startY + 0.3, 0.02]}
          fontSize={0.11}
          color="#334155"
          anchorX="center"
          anchorY="middle"
        >
          {d}
        </Text>
      ))}

      {/* Grid cells */}
      {slots}
    </group>
  );
}

import { RoundedBox } from "@react-three/drei";

interface ChartBaseProps {
  primaryColor: string;
  accentColor: string;
}

/**
 * Bar Chart floor plate + axis lines.
 * Sits at y=0; bars grow upward from here.
 */
export function ChartBase({ primaryColor, accentColor }: ChartBaseProps) {
  return (
    <group>
      {/* Floor plate — dark glossy panel */}
      <RoundedBox
        args={[3.1, 0.09, 0.9]}
        radius={0.04}
        smoothness={4}
        position={[0, -0.045, 0]}
        receiveShadow
      >
        <meshStandardMaterial color="#0b1120" roughness={0.3} metalness={0.7} />
      </RoundedBox>

      {/* Glowing rim edge on the front face */}
      <mesh position={[0, 0, 0.455]}>
        <boxGeometry args={[3.1, 0.02, 0.01]} />
        <meshBasicMaterial color={accentColor} toneMapped={false} />
      </mesh>

      {/* Y-axis vertical bar */}
      <mesh position={[-1.52, 0.8, 0]}>
        <boxGeometry args={[0.03, 1.6, 0.03]} />
        <meshStandardMaterial
          color={primaryColor}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>

      {/* X-axis horizontal bar */}
      <mesh position={[0, 0, 0]}>
        <boxGeometry args={[3.1, 0.03, 0.03]} />
        <meshStandardMaterial
          color={primaryColor}
          roughness={0.4}
          metalness={0.3}
        />
      </mesh>

      {/* Horizontal grid lines (3 levels) */}
      {[0.55, 1.1, 1.65].map((y, i) => (
        <mesh key={i} position={[0.78, y, 0]}>
          <boxGeometry args={[3.0, 0.015, 0.015]} />
          <meshBasicMaterial
            color={primaryColor}
            toneMapped={false}
            opacity={0.18}
            transparent
          />
        </mesh>
      ))}

      {/* Corner accent dot */}
      <mesh position={[-1.52, 0, 0]}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color={accentColor} toneMapped={false} />
      </mesh>
    </group>
  );
}

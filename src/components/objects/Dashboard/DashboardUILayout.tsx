import { RoundedBox } from "@react-three/drei";

interface DashboardUILayoutProps {
  accentColor: string;
}

/**
 * Modern "Pro" UI Layout for the Analytics Dashboard icon.
 * Includes sidebar, header, and KPI card widgets.
 */
export function DashboardUILayout({ accentColor }: DashboardUILayoutProps) {
  return (
    <group position={[0, 0, 0.15]}>
      {/* 1. Sidebar (Absolute Left Constraint) */}
      <group position={[-1.15, 0, 0]}>
        <RoundedBox args={[0.2, 1.5, 0.02]} radius={0.02}>
          <meshStandardMaterial color="#ffffff" opacity={0.05} transparent />
        </RoundedBox>
        {/* Navigation Dot Indicators */}
        {[0.5, 0.2, -0.1, -0.4].map((y, i) => (
          <mesh key={i} position={[0, y, 0.01]}>
            <sphereGeometry args={[0.035, 16, 16]} />
            <meshStandardMaterial
              color={i === 0 ? accentColor : "#475569"}
              emissive={i === 0 ? accentColor : "#000000"}
              emissiveIntensity={i === 0 ? 1 : 0}
            />
          </mesh>
        ))}
      </group>

      {/* 2. Header Bar (Top Centered in main slot) */}
      <group position={[0.2, 0.72, 0]}>
        <RoundedBox args={[1.5, 0.12, 0.02]} radius={0.05}>
          <meshStandardMaterial color="#ffffff" opacity={0.08} transparent />
        </RoundedBox>
        {/* Search/Filter Pill */}
        <RoundedBox
          args={[0.3, 0.06, 0.03]}
          radius={0.03}
          position={[0.5, 0, 0.01]}
        >
          <meshStandardMaterial color={accentColor} roughness={0.3} />
        </RoundedBox>
      </group>

      {/* 3. KPI Metric Cards (Absolute Bottom Constraint) */}
      <group position={[0.15, -0.65, 0]}>
        {[-0.6, 0, 0.6].map((x, i) => (
          <group key={i} position={[x, 0, 0]}>
            <RoundedBox args={[0.5, 0.28, 0.03]} radius={0.06}>
              <meshStandardMaterial
                color="#0f172a"
                metalness={0.2}
                roughness={0.4}
              />
            </RoundedBox>
            {/* Small icon-block within card (Clean Detail) */}
            <mesh position={[-0.15, 0, 0.02]}>
              <boxGeometry args={[0.1, 0.1, 0.01]} />
              <meshStandardMaterial
                color={accentColor}
                opacity={0.4}
                transparent
              />
            </mesh>
          </group>
        ))}
      </group>
    </group>
  );
}

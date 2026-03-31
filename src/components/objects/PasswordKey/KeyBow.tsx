interface KeyBowProps {
  color?: string;
  accentColor?: string;
}

const BOW_R = 0.22;   // outer ring radius
const TUBE_R = 0.055; // tube thickness

/**
 * The round ring head of the key — a full torus with a glossy plastic
 * finish, plus a small cylinder "post" bridging the center (where the
 * blade attaches). An inner emissive ring gives a soft cyan glow.
 */
export function KeyBow({ color = "#3B3F8C", accentColor = "#00E5FF" }: KeyBowProps) {
  return (
    <group>
      {/* Outer ring */}
      <mesh castShadow>
        <torusGeometry args={[BOW_R, TUBE_R, 16, 48]} />
        <meshStandardMaterial
          color={color}
          roughness={0.25}
          metalness={0.1}
          envMapIntensity={0.5}
        />
      </mesh>

      {/* Inner glow ring — slightly smaller, emissive cyan */}
      <mesh>
        <torusGeometry args={[BOW_R * 0.62, TUBE_R * 0.35, 12, 48]} />
        <meshStandardMaterial
          color={accentColor}
          emissive={accentColor}
          emissiveIntensity={1.4}
          roughness={0.1}
          metalness={0.0}
          transparent
          opacity={0.85}
        />
      </mesh>

      {/* Center post — bridges the two sides where blade attaches */}
      <mesh castShadow rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[TUBE_R * 0.9, TUBE_R * 0.9, BOW_R * 2, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.25}
          metalness={0.1}
          envMapIntensity={0.5}
        />
      </mesh>
    </group>
  );
}

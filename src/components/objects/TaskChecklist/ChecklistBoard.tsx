import { RoundedBox } from "@react-three/drei";

interface ChecklistBoardProps {
  primaryColor?: string;
  clipColor?: string;
}

/**
 * ChecklistBoard
 * The base structure representing a clipboard or a soft glossy backboard
 * Sets the premium foundation for the list items.
 */
export function ChecklistBoard({ 
  primaryColor = "#c8cdd3", 
  clipColor = "#cbd5e1" 
}: ChecklistBoardProps) {
  return (
    <group>
      {/* The main backboard - light grey glossy #c8cdd3ff */}
      <RoundedBox args={[2.4, 3.4, 0.2]} radius={0.15} position={[0, 0, -0.15]}>
        <meshPhysicalMaterial
          color={primaryColor}
          roughness={0.4}
          clearcoat={0.3}
          clearcoatRoughness={0.4}
          envMapIntensity={0.8}
        />
      </RoundedBox>

      {/* Detail Divider Lines (HR lines) rendered on the board surface */}
      <group position={[0, 0, -0.05]}>
        <RoundedBox
          args={[2.0, 0.02, 0.01]}
          radius={0.01}
          position={[0, 1.15, 0]}
        >
          <meshPhysicalMaterial
            color="#cbd5e1"
            roughness={0.2}
            clearcoat={1.0}
          />
        </RoundedBox>
        <RoundedBox
          args={[2.0, 0.02, 0.01]}
          radius={0.01}
          position={[0, 0.45, 0]}
        >
          <meshPhysicalMaterial
            color="#cbd5e1"
            roughness={0.2}
            clearcoat={1.0}
          />
        </RoundedBox>
        <RoundedBox
          args={[2.0, 0.02, 0.01]}
          radius={0.01}
          position={[0, -0.25, 0]}
        >
          <meshPhysicalMaterial
            color="#cbd5e1"
            roughness={0.2}
            clearcoat={1.0}
          />
        </RoundedBox>
        <RoundedBox
          args={[2.0, 0.02, 0.01]}
          radius={0.01}
          position={[0, -0.95, 0]}
        >
          <meshPhysicalMaterial
            color="#cbd5e1"
            roughness={0.2}
            clearcoat={1.0}
          />
        </RoundedBox>
      </group>

      {/* The top clip / binding bar */}
      <RoundedBox
        args={[1.2, 0.3, 0.25]}
        radius={0.1}
        position={[0, 1.6, -0.1]}
      >
        <meshPhysicalMaterial
          color={clipColor} // Slate 300 base for metal feel
          roughness={0.3}
          metalness={0.7}
          clearcoat={0.5}
          envMapIntensity={2.0}
        />
      </RoundedBox>

      {/* Clip details (screws/rivets) */}
      <RoundedBox
        args={[0.15, 0.15, 0.3]}
        radius={0.05}
        position={[-0.4, 1.6, -0.1]}
      >
        <meshPhysicalMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
      </RoundedBox>
      <RoundedBox
        args={[0.15, 0.15, 0.3]}
        radius={0.05}
        position={[0.4, 1.6, -0.1]}
      >
        <meshPhysicalMaterial color="#94a3b8" metalness={0.9} roughness={0.2} />
      </RoundedBox>
    </group>
  );
}

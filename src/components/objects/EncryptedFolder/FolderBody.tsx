import { RoundedBox } from "@react-three/drei";

interface FolderBodyProps {
  color: string;
}

export function FolderBody({ color }: FolderBodyProps) {
  return (
    <group>
      {/* Main folder body */}
      <RoundedBox
        args={[1.8, 1.2, 0.14]}
        radius={0.08}
        smoothness={4}
        position={[0, 0, 0]}
        castShadow
        receiveShadow
      >
        <meshStandardMaterial color={color} roughness={0.22} metalness={0.12} />
      </RoundedBox>

      {/* Folder tab (top-left) */}
      <RoundedBox
        args={[0.65, 0.24, 0.14]}
        radius={0.06}
        smoothness={4}
        position={[-0.52, 0.71, 0]}
        castShadow
      >
        <meshStandardMaterial color={color} roughness={0.22} metalness={0.12} />
      </RoundedBox>
    </group>
  );
}

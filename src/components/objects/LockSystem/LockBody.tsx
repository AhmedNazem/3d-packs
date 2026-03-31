import { RoundedBox } from "@react-three/drei";

interface LockBodyProps {
  color?: string;
}

/**
 * Squat rounded padlock housing — the main glossy plastic body.
 */
export function LockBody({ color = "#3B3F8C" }: LockBodyProps) {
  return (
    <RoundedBox
      args={[0.72, 0.56, 0.32]}
      radius={0.07}
      smoothness={4}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={color}
        roughness={0.3}
        metalness={0.05}
        envMapIntensity={0.4}
      />
    </RoundedBox>
  );
}

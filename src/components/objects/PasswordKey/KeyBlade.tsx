import { RoundedBox } from "@react-three/drei";

interface KeyBladeProps {
  color?: string;
}

const BLADE_W = 0.62;  // total length of the blade shaft
const BLADE_H = 0.1;   // height of the shaft
const BLADE_D = 0.09;  // depth (Z)
const BLADE_X = 0.31 + 0.22; // center offset: half-blade + bow radius

/**
 * The flat rectangular shaft of the key extending rightward from the bow.
 * Uses a RoundedBox so edges stay soft and match the design system.
 */
export function KeyBlade({ color = "#3B3F8C" }: KeyBladeProps) {
  return (
    <RoundedBox
      args={[BLADE_W, BLADE_H, BLADE_D]}
      radius={0.018}
      smoothness={3}
      position={[BLADE_X, 0, 0]}
      castShadow
      receiveShadow
    >
      <meshStandardMaterial
        color={color}
        roughness={0.25}
        metalness={0.1}
        envMapIntensity={0.5}
      />
    </RoundedBox>
  );
}

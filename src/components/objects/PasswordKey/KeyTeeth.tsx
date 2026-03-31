import { RoundedBox } from "@react-three/drei";

interface KeyTeethProps {
  color?: string;
}

// Blade baseline: bottom edge is at y = -0.05 (blade H=0.1, centered at y=0)
// Teeth hang below that edge
const TOOTH_W = 0.09;
const TOOTH_D = 0.09;
const BLADE_BOTTOM_Y = -0.05;
const BLADE_X_START = 0.22; // where blade starts (bow right edge)

// Three teeth at different heights to create a classic key profile
const TEETH: { x: number; h: number }[] = [
  { x: BLADE_X_START + 0.10, h: 0.10 },
  { x: BLADE_X_START + 0.28, h: 0.07 },
  { x: BLADE_X_START + 0.47, h: 0.12 },
];

/**
 * Three rectangular notch-teeth along the bottom edge of the blade.
 * Heights vary to create the recognisable key-cut silhouette.
 */
export function KeyTeeth({ color = "#3B3F8C" }: KeyTeethProps) {
  return (
    <group>
      {TEETH.map(({ x, h }, i) => (
        <RoundedBox
          key={i}
          args={[TOOTH_W, h, TOOTH_D]}
          radius={0.014}
          smoothness={3}
          position={[x, BLADE_BOTTOM_Y - h / 2, 0]}
          castShadow
        >
          <meshStandardMaterial
            color={color}
            roughness={0.25}
            metalness={0.1}
            envMapIntensity={0.5}
          />
        </RoundedBox>
      ))}
    </group>
  );
}

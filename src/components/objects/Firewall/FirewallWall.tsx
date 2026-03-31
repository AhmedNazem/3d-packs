import { RoundedBox } from "@react-three/drei";

interface FirewallWallProps {
  color?: string;
}

const W = 2.2;
const H = 1.6;
const D = 0.28;
const FZ = D / 2 + 0.001; // just in front of the face

/**
 * Glossy brick wall panel — the core visual metaphor for a firewall.
 * Running-bond brick pattern achieved with thin mortar lines on the front face.
 */
export function FirewallWall({ color = "#3B3F8C" }: FirewallWallProps) {
  return (
    <group>
      {/* Main wall body */}
      <RoundedBox args={[W, H, D]} radius={0.06} smoothness={4} castShadow>
        <meshStandardMaterial
          color={color}
          roughness={0.18}
          metalness={0.35}
          envMapIntensity={0.6}
        />
      </RoundedBox>

      {/* Horizontal mortar lines — divide wall into 3 rows */}
      {[-0.28, 0.28].map((y, i) => (
        <mesh key={`h${i}`} position={[0, y, FZ]}>
          <boxGeometry args={[W - 0.1, 0.022, 0.004]} />
          <meshStandardMaterial color="#1a1e42" roughness={0.5} metalness={0.1} />
        </mesh>
      ))}

      {/* Top row vertical joint — 1 joint at center (2 bricks) */}
      <mesh position={[0, 0.51, FZ]}>
        <boxGeometry args={[0.022, 0.50, 0.004]} />
        <meshStandardMaterial color="#1a1e42" roughness={0.5} metalness={0.1} />
      </mesh>

      {/* Middle row vertical joints — 2 joints offset (3 bricks) */}
      {[-0.73, 0.73].map((x, i) => (
        <mesh key={`vm${i}`} position={[x, 0, FZ]}>
          <boxGeometry args={[0.022, 0.54, 0.004]} />
          <meshStandardMaterial color="#1a1e42" roughness={0.5} metalness={0.1} />
        </mesh>
      ))}

      {/* Bottom row vertical joint — 1 joint at center (2 bricks) */}
      <mesh position={[0, -0.51, FZ]}>
        <boxGeometry args={[0.022, 0.50, 0.004]} />
        <meshStandardMaterial color="#1a1e42" roughness={0.5} metalness={0.1} />
      </mesh>
    </group>
  );
}

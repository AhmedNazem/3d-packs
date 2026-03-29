import { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Sphere, Cylinder } from '@react-three/drei';
import * as THREE from 'three';
import type { IconProps } from '../../types/icon';

/** Positions for network layers: input (3), hidden (4), output (2) */
const LAYER_POSITIONS: [number, number, number][][] = [
  // Input layer (x = -1.0)
  [[-1.0, 0.5, 0], [-1.0, 0, 0], [-1.0, -0.5, 0]],
  // Hidden layer (x = 0)
  [[0, 0.75, 0], [0, 0.25, 0], [0, -0.25, 0], [0, -0.75, 0]],
  // Output layer (x = 1.0)
  [[1.0, 0.25, 0], [1.0, -0.25, 0]],
];

/** Pre-compute all connections between adjacent layers */
function buildConnections() {
  const conns: { from: [number, number, number]; to: [number, number, number] }[] = [];
  for (let l = 0; l < LAYER_POSITIONS.length - 1; l++) {
    for (const from of LAYER_POSITIONS[l]) {
      for (const to of LAYER_POSITIONS[l + 1]) {
        conns.push({ from, to });
      }
    }
  }
  return conns;
}

/** A single edge cylinder between two node positions */
function Edge({ from, to, color }: {
  from: [number, number, number];
  to: [number, number, number];
  color: string;
}) {
  const mid = useMemo<[number, number, number]>(() => [
    (from[0] + to[0]) / 2,
    (from[1] + to[1]) / 2,
    (from[2] + to[2]) / 2,
  ], [from, to]);

  const length = useMemo(() => {
    const dx = to[0] - from[0];
    const dy = to[1] - from[1];
    const dz = to[2] - from[2];
    return Math.sqrt(dx * dx + dy * dy + dz * dz);
  }, [from, to]);

  const rotation = useMemo(() => {
    const dir = new THREE.Vector3(
      to[0] - from[0],
      to[1] - from[1],
      to[2] - from[2],
    ).normalize();
    const quat = new THREE.Quaternion().setFromUnitVectors(
      new THREE.Vector3(0, 1, 0),
      dir,
    );
    const euler = new THREE.Euler().setFromQuaternion(quat);
    return [euler.x, euler.y, euler.z] as [number, number, number];
  }, [from, to]);

  return (
    <Cylinder args={[0.02, 0.02, length, 6]} position={mid} rotation={rotation}>
      <meshStandardMaterial color={color} roughness={0.3} metalness={0.6} opacity={0.5} transparent />
    </Cylinder>
  );
}

export function Icon03_NeuralNetwork({
  primaryColor = '#0ea5e9',
  accentColor = '#d946ef',
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const nodeRefs = useRef<(THREE.MeshPhysicalMaterial | null)[]>([]);
  const connections = useMemo(() => buildConnections(), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime * 2 * animationIntensity;
    nodeRefs.current.forEach((mat, i) => {
      if (mat) {
        // Each node pulses at a slightly offset phase for a cascading "thinking" effect
        mat.emissiveIntensity = 2 + Math.sin(t + i * 0.7) * 1.5;
      }
    });
  });

  // Determine node colors: input=primary, hidden=accent, output=mix
  const getNodeColor = (layerIdx: number) => {
    if (layerIdx === 0) return primaryColor;
    if (layerIdx === 1) return accentColor;
    return '#38bdf8'; // Output nodes — cyan accent
  };

  return (
    <group position={[0, -0.1 * scale, 0]} scale={scale}>
      {/* ── Edges (connections between nodes) ── */}
      {connections.map((conn, i) => (
        <Edge key={`edge-${i}`} from={conn.from} to={conn.to} color={primaryColor} />
      ))}

      {/* ── Nodes (spheres) ── */}
      {LAYER_POSITIONS.map((layer, layerIdx) =>
        layer.map((pos, nodeIdx) => {
          const globalIdx = LAYER_POSITIONS.slice(0, layerIdx)
            .reduce((sum, l) => sum + l.length, 0) + nodeIdx;
          const color = getNodeColor(layerIdx);
          const isLarge = layerIdx === 1; // Hidden layer nodes are bigger

          return (
            <Sphere
              key={`node-${layerIdx}-${nodeIdx}`}
              args={[isLarge ? 0.14 : 0.11, 32, 32]}
              position={pos}
            >
              <meshPhysicalMaterial
                ref={(el) => { nodeRefs.current[globalIdx] = el; }}
                color={color}
                emissive={color}
                emissiveIntensity={2.5}
                toneMapped={false}
                roughness={0.2}
                metalness={0.3}
              />
            </Sphere>
          );
        })
      )}

      {/* ── Subtle base platform ── */}
      <mesh position={[0, -0.85, 0]} receiveShadow>
        <cylinderGeometry args={[1.3, 1.4, 0.08, 32]} />
        <meshStandardMaterial color="#0f172a" roughness={0.15} metalness={0.1} />
      </mesh>
    </group>
  );
}

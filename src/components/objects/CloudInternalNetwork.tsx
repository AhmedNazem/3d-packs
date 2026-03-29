import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';

interface CloudInternalNetworkProps {
  accentColor: string;
}

/**
 * CloudInternalNetwork: Glowing "AI synapses" (internal connections) inside the cloud.
 * Adds a layer of technical detail representing the AI processing.
 */
export function CloudInternalNetwork({ accentColor }: CloudInternalNetworkProps) {
  const lineCount = 12;
  const lines = useMemo(() => {
    let seed = 456;
    const rnd = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    return Array.from({ length: lineCount }, () => {
      const start = new THREE.Vector3((rnd() - 0.5) * 1.2, (rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.8);
      const end = new THREE.Vector3((rnd() - 0.5) * 1.2, (rnd() - 0.5) * 0.6, (rnd() - 0.5) * 0.8);
      return { start, end, speed: 0.8 + rnd() * 1.2, phase: rnd() * Math.PI };
    });
  }, []);

  const materialRef = useRef<THREE.MeshStandardMaterial>(null);

  useFrame((state) => {
    if (!materialRef.current) return;
    const t = state.clock.elapsedTime;
    materialRef.current.emissiveIntensity = 2 + Math.sin(t * 2) * 1.5;
  });

  return (
    <group>
      {lines.map((line, i) => (
        <group key={i}>
          <mesh position={line.start.clone().lerp(line.end, 0.5)} 
                quaternion={new THREE.Quaternion().setFromUnitVectors(
                  new THREE.Vector3(0, 1, 0), 
                  line.end.clone().sub(line.start).normalize()
                )}>
            <cylinderGeometry args={[0.01, 0.01, line.start.distanceTo(line.end), 8]} />
            <meshStandardMaterial
              ref={i === 0 ? materialRef : null}
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={4}
              transparent
              opacity={0.3}
            />
          </mesh>
          {/* Small nodes at junctions */}
          <mesh position={line.start}>
            <sphereGeometry args={[0.025, 8, 8]} />
            <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={5} />
          </mesh>
        </group>
      ))}
    </group>
  );
}

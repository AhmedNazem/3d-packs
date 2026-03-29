import { useRef, useMemo } from 'react';
import * as THREE from 'three';
import { useFrame } from '@react-three/fiber';
import { Box } from '@react-three/drei';

interface CloudDataFlowProps {
  accentColor: string;
}

/**
 * CloudDataFlow: Animated "data bits" floating or orbiting around the cloud.
 */
export function CloudDataFlow({ accentColor }: CloudDataFlowProps) {
  const particlesCount = 12;
  const particles = useMemo(() => {
    // Simple seeded PRNG to satisfy React purity rules
    let seed = 123;
    const rnd = () => {
      const x = Math.sin(seed++) * 10000;
      return x - Math.floor(x);
    };

    return Array.from({ length: particlesCount }, () => ({
      initialPosition: new THREE.Vector3(
        (rnd() - 0.5) * 2.5,
        (rnd() - 0.5) * 1.5,
        (rnd() - 0.5) * 2.0
      ),
      speed: 0.5 + rnd() * 0.5,
      phase: rnd() * Math.PI * 2,
    }));
  }, []);

  const groupRefs = useRef<(THREE.Group | null)[]>([]);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    groupRefs.current.forEach((group, i) => {
      if (!group) return;
      const p = particles[i];
      // Orbiting movement
      const angle = t * p.speed + p.phase;
      const radius = 1.6 + Math.sin(t * 0.2) * 0.2;
      group.position.x = Math.cos(angle) * radius;
      group.position.z = Math.sin(angle) * radius;
      group.position.y = Math.sin(angle * 1.5) * 0.5 + p.initialPosition.y * 0.2;
      // Pulsing scale
      const s = 0.08 + Math.sin(t * 4 + p.phase) * 0.04;
      group.scale.setScalar(s);
    });
  });

  return (
    <group>
      {particles.map((_, i) => (
        <group key={i} ref={(el) => (groupRefs.current[i] = el)}>
          <Box args={[1, 1, 1]}>
            <meshStandardMaterial
              color={accentColor}
              emissive={accentColor}
              emissiveIntensity={4}
              transparent
              opacity={0.8}
            />
          </Box>
        </group>
      ))}
    </group>
  );
}

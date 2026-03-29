import { useRef, useMemo } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

interface MLWorkflowLineProps {
  start: [number, number, number];
  end: [number, number, number];
  primaryColor: string;
  accentColor: string;
}

/**
 * ML Workflow Line: Manhattan-routed connections with traveling data pulses.
 */
export function MLWorkflowLine({
  start,
  end,
  primaryColor,
  accentColor,
}: MLWorkflowLineProps) {
  const lineRef = useRef<THREE.LineSegments>(null);
  const pulseRef = useRef<THREE.Mesh>(null);

  const { points, startVec, elbowVec, endVec } = useMemo(() => {
    const s = new THREE.Vector3(...start);
    const e = new THREE.Vector3(...end);
    
    // Create Manhattan elbow: Move in Z first, then X/Y
    // This creates the "circuit board" look from the reference
    const elbow = new THREE.Vector3(s.x, s.y, e.z);
    
    return {
      startVec: s,
      elbowVec: elbow,
      endVec: e,
      points: [s, elbow, elbow, e], // LineSegments expects pairs
    };
  }, [start, end]);

  const geometry = useMemo(() => {
    return new THREE.BufferGeometry().setFromPoints(points);
  }, [points]);

  useFrame((state) => {
    const t = (state.clock.elapsedTime * 0.4) % 1.0;
    if (pulseRef.current) {
      // Interpolate along the 2-segment elbow path
      if (t < 0.5) {
        pulseRef.current.position.lerpVectors(startVec, elbowVec, t * 2);
      } else {
        pulseRef.current.position.lerpVectors(elbowVec, endVec, (t - 0.5) * 2);
      }
      pulseRef.current.scale.setScalar(Math.sin(t * Math.PI) * 0.04 + 0.02);
    }
  });

  return (
    <group>
      <lineSegments ref={lineRef} geometry={geometry}>
        <lineBasicMaterial
          color={primaryColor}
          transparent
          opacity={0.3}
          linewidth={1}
        />
      </lineSegments>

      {/* Traveling Data Pulse */}
      <mesh ref={pulseRef}>
        <sphereGeometry args={[0.8, 8, 8]} />
        <meshBasicMaterial color={accentColor} toneMapped={false} />
      </mesh>
    </group>
  );
}

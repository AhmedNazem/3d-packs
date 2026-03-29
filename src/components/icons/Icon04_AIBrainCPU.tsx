import { useRef, useMemo, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { RoundedBox, Text, Float } from "@react-three/drei";

import type { IconProps } from "../../types/icon";
import { useReducedMotion } from "../../hooks/useReducedMotion";
import { createCircuitFlowMaterial } from "../../shaders/CircuitFlowShader";
import { BasePlatform } from "../objects/BasePlatform";

/**
 * Icon 04: AI CPU Chip (Redesign)
 * A premium 3D icon matching the user's reference image structure.
 * Features 16 symmetrical circuit branches with glowing data nodes.
 */
export function Icon04_AIBrainCPU({
  primaryColor = "#0ea5e9",
  accentColor = "#d946ef",
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const nodesRef = useRef<THREE.InstancedMesh>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const reducedMotion = useReducedMotion();
  const tempObject = useMemo(() => new THREE.Object3D(), []);

  // 1. Initialize Materials 
  const flowMat = useMemo(
    () => createCircuitFlowMaterial(primaryColor, accentColor),
    [primaryColor, accentColor]
  );

  const chipMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: "#0f172a",
    roughness: 0.1,
    metalness: 0.9,
    envMapIntensity: 1.5,
  }), []);

  const nodeMat = useMemo(() => new THREE.MeshStandardMaterial({
    color: accentColor,
    emissive: accentColor,
    emissiveIntensity: 1.5,
    toneMapped: false,
    roughness: 0,
  }), [accentColor]);

  // 2. Build 16 Symmetrical Branches (4 per side)
  const { lineGeometry, nodePositions } = useMemo(() => {
    const vertices: number[] = [];
    const progresses: number[] = [];
    const positions: [number, number, number][] = [];

    const addBranch = (sideX: number, sideZ: number, offset: number) => {
      // Start at chip edge
      const startX = sideX !== 0 ? sideX * 0.85 : offset * 0.4;
      const startZ = sideZ !== 0 ? sideZ * 0.85 : offset * 0.4;
      
      // First bend (outward)
      const midX1 = sideX !== 0 ? sideX * 1.1 : offset * 0.5;
      const midZ1 = sideZ !== 0 ? sideZ * 1.1 : offset * 0.5;

      // Second bend (angled 45deg like icon)
      const midX2 = sideX !== 0 ? sideX * 1.4 : (offset > 0 ? midX1 + 0.3 : midX1 - 0.3);
      const midZ2 = sideZ !== 0 ? sideZ * 1.4 : (offset > 0 ? midZ1 + 0.3 : midZ1 - 0.3);

      // Final node position
      const endX = sideX !== 0 ? sideX * 1.8 : midX2;
      const endZ = sideZ !== 0 ? sideZ * 1.8 : midZ2;

      // Add line segments
      // Segment 1
      vertices.push(startX, 0, startZ, midX1, 0, midZ1);
      progresses.push(0, 0.3);
      // Segment 2
      vertices.push(midX1, 0, midZ1, midX2, 0, midZ2);
      progresses.push(0.3, 0.7);
      // Segment 3
      vertices.push(midX2, 0, midZ2, endX, 0, endZ);
      progresses.push(0.7, 1.0);

      positions.push([endX, 0, endZ]);
    };

    // 4 Sides x 4 Branches each = 16
    const offsets = [-0.6, -0.2, 0.2, 0.6];
    
    offsets.forEach(off => addBranch(1, 0, off));  // Right
    offsets.forEach(off => addBranch(-1, 0, off)); // Left
    offsets.forEach(off => addBranch(0, 1, off));  // Bottom (In view space)
    offsets.forEach(off => addBranch(0, -1, off)); // Top (In view space)

    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.Float32BufferAttribute(vertices, 3));
    geo.setAttribute("lineProgress", new THREE.Float32BufferAttribute(progresses, 1));
    
    return { lineGeometry: geo, nodePositions: positions };
  }, []);

  // 3. Animation Loop
  useFrame((state) => {
    const t = state.clock.elapsedTime * animationIntensity;

    // Pulse the Flow Material
    if (linesRef.current) {
        const mat = linesRef.current.material as THREE.ShaderMaterial;
        if (mat.uniforms) mat.uniforms.uTime.value = t;
    }

    // Removed text pulse to simplify and fix ref lint

    // Pulse the Nodes
    if (nodesRef.current) {
        nodePositions.forEach((pos, i) => {
            const phase = i * 0.5 + t * 4.0;
            const nodePulse = (Math.sin(phase) + 1) / 2;
            const s = 0.08 + nodePulse * 0.04;
            tempObject.position.set(pos[0], pos[1], pos[2]);
            tempObject.scale.set(s, s, s);
            tempObject.updateMatrix();
            nodesRef.current!.setMatrixAt(i, tempObject.matrix);
        });
        nodesRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -0.2 * scale, 0]} scale={scale}>
      <Float speed={reducedMotion ? 0 : 2} rotationIntensity={0.2} floatIntensity={0.5}>
        {/* Central Chip Base */}
        <RoundedBox args={[1.7, 0.35, 1.7]} radius={0.15} smoothness={4}>
          <primitive object={chipMat} attach="material" />
        </RoundedBox>

        {/* 3D "AI" Typography */}
        <Suspense fallback={null}>
          <Text
            position={[0, 0.2, 0]}
            rotation={[-Math.PI / 2, 0, 0]}
            fontSize={0.8}
            fontWeight={900}
            color={accentColor}
            anchorX="center"
            anchorY="middle"
            letterSpacing={-0.05}
            maxWidth={1.5}
          >
            AI
          </Text>
        </Suspense>

        {/* 16 Circuit Traces */}
        <lineSegments ref={linesRef} geometry={lineGeometry}>
            <primitive object={flowMat} attach="material" />
        </lineSegments>

        {/* 16 Endpoint Nodes */}
        <instancedMesh ref={nodesRef} args={[new THREE.SphereGeometry(1, 16, 16), nodeMat, 16]} />
      </Float>

      {/* Shared Platform */}
      <BasePlatform 
        primaryColor={primaryColor} 
        accentColor={accentColor} 
        animationIntensity={animationIntensity}
      />
    </group>
  );
}

// Helper to check reduced motion inside the component
// Removed hardcoded variable

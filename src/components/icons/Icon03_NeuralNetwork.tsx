import { useRef, useMemo, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

import type { IconProps } from "../../types/icon";
import { generateNeuralTopology, NEURAL_LAYERS } from "../../lib/neuralTopology";
import { createDataFlowMaterial } from "../../shaders/NeuralNetworkShader";
import { BasePlatform } from "../objects/BasePlatform";

/**
 * Icon 03: Neural Network
 * A premium, volumetric 3D network topology with data flow animation.
 * Features instanced rendering for performance and a sci-fi pedestal.
 * 
 * Best Practices Included:
 * - Separated math (topology) from UI
 * - Reusable BasePlatform component
 * - Modular shader materials
 * - Ref-based state to satisfy React Compiler
 */
export function Icon03_NeuralNetwork({
  primaryColor = "#0ea5e9",
  accentColor = "#d946ef",
  scale = 1,
  animationIntensity = 1,
}: IconProps) {
  const groupRef = useRef<THREE.Group>(null);
  const linesRef = useRef<THREE.LineSegments>(null);
  const coreRef = useRef<THREE.InstancedMesh>(null);
  const glassRef = useRef<THREE.InstancedMesh>(null);
  
  // Mutable Object3D for matrix calculations (Ref-based for React 19 safety)
  const tempObject = useRef(new THREE.Object3D());

  // 1. Initialize Network Topology
  const { positions, linePoints, layerIndices } = useMemo(
    () => generateNeuralTopology(),
    [],
  );

  // 2. Initialize Geometries & Materials
  const linesGeometry = useMemo(() => {
    const geo = new THREE.BufferGeometry();
    geo.setAttribute("position", new THREE.BufferAttribute(new Float32Array(linePoints), 3));
    geo.computeBoundingSphere();
    return geo;
  }, [linePoints]);

  const linesMaterial = useMemo(
    () => createDataFlowMaterial(primaryColor, accentColor),
    [primaryColor, accentColor]
  );

  const nodeGeo = useMemo(() => new THREE.IcosahedronGeometry(1, 2), []);
  const coreMat = useMemo(() => new THREE.MeshBasicMaterial({ toneMapped: false }), []);
  const glassMat = useMemo(() => new THREE.MeshStandardMaterial({
    roughness: 0.1,
    metalness: 0.2,
    transparent: true,
    opacity: 0.4,
    color: "#ffffff",
    emissive: "#ffffff",
    emissiveIntensity: 0.2,
  }), []);

  // 3. Pre-seed Core Colors (Preventing Infinity Glitch)
  const colorArray = useMemo(() => {
    const colors = new Float32Array(positions.length * 3);
    const cPrimary = new THREE.Color(primaryColor);
    const cAccent = new THREE.Color(accentColor);
    const cOutput = new THREE.Color("#38bdf8");

    positions.forEach((_, i) => {
      const layerIdx = layerIndices[i];
      // Clone before modifying to avoid exponential multiplication bug
      const nodeColor = (
        layerIdx === 3 ? cOutput : 
        (layerIdx === 1 || layerIdx === 2 ? cAccent : cPrimary)
      ).clone().multiplyScalar(2.0);

      colors[i * 3] = nodeColor.r;
      colors[i * 3 + 1] = nodeColor.g;
      colors[i * 3 + 2] = nodeColor.b;
    });
    return colors;
  }, [positions, layerIndices, primaryColor, accentColor]);

  // Apply colors to InstancedMesh once on mount/color change
  useEffect(() => {
    const mesh = coreRef.current;
    if (!mesh) return;
    const c = new THREE.Color();
    positions.forEach((_, i) => {
      const start = i * 3;
      c.setRGB(colorArray[start], colorArray[start + 1], colorArray[start + 2]);
      mesh.setColorAt(i, c);
    });
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
  }, [positions, colorArray]);

  // 4. Animation Loop
  useFrame((state) => {
    const t = state.clock.elapsedTime * animationIntensity;

    // Gently float/rotate the entire network
    if (groupRef.current) {
      groupRef.current.rotation.y = Math.sin(t * 0.15) * 0.15;
      groupRef.current.position.y = Math.sin(t * 0.6) * 0.05 + 0.1;
    }

    // Sync uTime uniform via ref
    if (linesRef.current) {
      const mat = linesRef.current.material as THREE.ShaderMaterial;
      if (mat?.uniforms?.uTime) {
        mat.uniforms.uTime.value = t;
      }
    }

    // Animate core pulsing (Instance Rendering)
    if (coreRef.current && glassRef.current) {
      positions.forEach((pos, i) => {
        const phase = pos[0] * 1.5 - t * 4.0 + pos[1] * pos[2] * 3.0;
        const pulse = Math.max(0, Math.sin(phase));
        const layerIdx = layerIndices[i];
        
        const baseScale = NEURAL_LAYERS[layerIdx].isLarge ? 0.07 : 0.05;
        const activeScale = baseScale * (1 + pulse * 0.25);

        // Core
        tempObject.current.position.set(pos[0], pos[1], pos[2]);
        tempObject.current.scale.set(activeScale, activeScale, activeScale);
        tempObject.current.updateMatrix();
        coreRef.current!.setMatrixAt(i, tempObject.current.matrix);

        // Glass Shell
        const glassScale = activeScale * 1.5;
        tempObject.current.scale.set(glassScale, glassScale, glassScale);
        tempObject.current.updateMatrix();
        glassRef.current!.setMatrixAt(i, tempObject.current.matrix);
      });
      coreRef.current.instanceMatrix.needsUpdate = true;
      glassRef.current.instanceMatrix.needsUpdate = true;
    }
  });

  return (
    <group position={[0, -0.2 * scale, 0]} scale={scale}>
      {/* Network Logic Group */}
      <group ref={groupRef}>
        <lineSegments
          ref={linesRef}
          geometry={linesGeometry}
          material={linesMaterial}
        />
        <instancedMesh ref={coreRef} args={[nodeGeo, coreMat, positions.length]} />
        <instancedMesh ref={glassRef} args={[nodeGeo, glassMat, positions.length]} />
      </group>

      {/* Shared Platform */}
      <BasePlatform 
        primaryColor={primaryColor} 
        accentColor={accentColor} 
        animationIntensity={animationIntensity}
      />
    </group>
  );
}

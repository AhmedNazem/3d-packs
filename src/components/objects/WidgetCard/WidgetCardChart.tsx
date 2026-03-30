import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { Line } from "@react-three/drei";
import type { IconProps } from "../../../types/icon";

interface LineRef extends THREE.Mesh {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  geometry: any; // In Three.js Line2, geometry is a LineGeometry
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  material: any; // In Three.js Line2, material is a LineMaterial
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  computeLineDistances: () => any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isLine2: any;
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  isLineSegments2: any;
}

/**
 * WidgetCardChart: Animated mini line chart for the Widget Card.
 * Uses a oscillating points system to simulate real-time data movement.
 * Material: High-gloss pastel accent color.
 */
export function WidgetCardChart({
  accentColor = "#f472b6",
  animationIntensity = 1,
}: Partial<IconProps>) {
  const lineRef = useRef<LineRef>(null!);

  // Generate initial points for a smooth sparkline - expanded for the larger card
  const points = [
    new THREE.Vector3(-0.8, -0.2, 0.08),
    new THREE.Vector3(-0.5, 0.1, 0.08),
    new THREE.Vector3(-0.2, -0.05, 0.08),
    new THREE.Vector3(0.1, 0.25, 0.08),
    new THREE.Vector3(0.4, -0.1, 0.08),
    new THREE.Vector3(0.8, 0.15, 0.08),
  ];

  // Animation loop to wobble the chart points
  useFrame((state) => {
    if (!lineRef.current || animationIntensity === 0) return;
    const time = state.clock.getElapsedTime();

    // Animate the control points with smooth sinusoidal offsets
    const animatedPoints = points.map((p, i) => {
      const offset = Math.sin(time * 2 + i * 1.2) * 0.08 * animationIntensity;
      return new THREE.Vector3(p.x, p.y + offset, p.z);
    });

    // Create a smooth curve from animated control points
    const curve = new THREE.CatmullRomCurve3(animatedPoints);
    const curvePoints = curve.getPoints(64); // Higher density for smoothness

    // Flatten curve points into [x, y, z, ...] array
    const flatPoints: number[] = [];
    curvePoints.forEach((p) => flatPoints.push(p.x, p.y, p.z));

    // Update the Line2 geometry's internal attribute
    if (lineRef.current.geometry) {
      lineRef.current.geometry.setPositions(flatPoints);
      lineRef.current.computeLineDistances();
    }
  });

  return (
    <group position={[0, -0.2, 0]}>
      {/* The animated sparkline */}
      <Line
        ref={lineRef}
        points={points}
        color={accentColor}
        lineWidth={3.5}
        transparent
        opacity={0.8}
      />
    </group>
  );
}

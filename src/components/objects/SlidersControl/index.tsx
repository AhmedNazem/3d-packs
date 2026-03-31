import { ControlBase } from "./ControlBase";
import { SliderBar } from "./SliderBar";

interface SlidersControlProps {
  primaryColor?: string;
  accentColor?: string;
  color3?: string;
  color4?: string;
  scale?: number;
}

/**
 * SlidersControl - High-end assembled 3D mechanical interface.
 * Orchestrates multiple sliders with professional material gradients and layout.
 */
export function SlidersControl({
  primaryColor = "#38bdf8",
  accentColor = "#10b981",
  color3 = "#f43f5e",
  color4 = "#f8fafc",
  scale = 1.0,
}: SlidersControlProps) {
  return (
    <group scale={scale} rotation={[0.15, -0.4, 0]}>
      {/* The main platform */}
      <ControlBase color={color4} />

      {/* THREE professional sliders with unique palettes */}
      {/* Slider 1: Left (Electric Blue) */}
      <SliderBar 
        position={[-0.8, -0.05, 0.1]} 
        color={primaryColor} 
        intensity={1.3} 
        offset={0} 
      />

      {/* Slider 2: Center (Vibrant Emerald) */}
      <SliderBar 
        position={[0, -0.05, 0.1]} 
        color={accentColor} 
        intensity={0.9} 
        offset={2.4} 
      />

      {/* Slider 3: Right (Sunset Coral) */}
      <SliderBar 
        position={[0.8, -0.05, 0.1]} 
        color={color3} 
        intensity={1.6} 
        offset={4.8} 
      />

      {/* Technical Detail: Small glowing indicator on base side */}
      <mesh position={[-1.25, 0.1, 0.4]} rotation={[0, 0, Math.PI / 2]}>
        <cylinderGeometry args={[0.015, 0.015, 0.05, 8]} />
        <meshBasicMaterial color="#38bdf8" toneMapped={false} />
      </mesh>
    </group>
  );
}

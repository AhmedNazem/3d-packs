import { RoundedBox } from "@react-three/drei";
import { Checkmark } from "./Checkmark";

interface ChecklistItemProps {
  position: [number, number, number];
  checked?: boolean;
  delay?: number;
  accentColor?: string;
  textColor?: string;
}

/**
 * A single row within the task checklist. 
 * Represents a discrete task with its own checkbox frame and minimal text block.
 */
export function ChecklistItem({ 
  position, 
  checked = false, 
  delay = 0,
  accentColor = "#ef4444",
  textColor = "#0f172a" 
}: ChecklistItemProps) {
  return (
    <group position={position}>
      {/* Checkbox Frame - Soft, slightly inset transparent acrylic look */}
      <RoundedBox args={[0.4, 0.4, 0.05]} radius={0.1} position={[-0.6, 0, 0]}>
        <meshPhysicalMaterial
          color="#f1f5f9" // Slate 50
          roughness={0.2}
          transmission={0.4}
          thickness={0.5}
          clearcoat={0.5}
          envMapIntensity={1.5}
        />
      </RoundedBox>
      
      {/* The checkmark itself */}
      {checked && (
        <group position={[-0.6, 0.05, 0.05]}>
          <Checkmark delay={delay} color={accentColor} />
        </group>
      )}

      {/* Row text line - minimalist pill shape representing a task description */}
      <RoundedBox args={[1.2, 0.08, 0.03]} radius={0.04} position={[0.3, 0.03, 0]}>
        <meshPhysicalMaterial
          color={textColor} // Very dark slate (almost black)
          roughness={0.6}
          clearcoat={0.1}
          envMapIntensity={0.8}
        />
      </RoundedBox>
      
      {/* Secondary text line (shorter) */}
      <RoundedBox args={[0.8, 0.05, 0.03]} radius={0.025} position={[0.1, -0.1, 0]}>
        <meshPhysicalMaterial
          color={textColor} // Slate 700 (dark)
          roughness={0.6}
          clearcoat={0.1}
          envMapIntensity={0.6}
        />
      </RoundedBox>
    </group>
  );
}

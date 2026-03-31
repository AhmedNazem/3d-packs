import { useRef, Suspense } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";
import { BellBody } from "./BellBody";
import { BellClapper } from "./BellClapper";
import { SoundWaves } from "./SoundWaves";
import { useQualityTier } from "../../../hooks/useQualityTier";

interface NotificationBellProps {
  primaryColor?: string;
  accentColor?: string;
  color3?: string;
  color4?: string;
}

/**
 * NotificationBell: Master component for the 3D Animated Bell.
 * Handles primary "ringing" animation and quality tier adaptive rendering.
 * Strictly under 150 lines.
 */
export function NotificationBell({
  primaryColor = "#FACC15",
  accentColor = "#EF4444",
  color3 = "#EAB308",
  color4 = "#CBD5E1",
}: NotificationBellProps) {
  const groupRef = useRef<THREE.Group>(null);
  const clapperRef = useRef<THREE.Group>(null);
  const quality = useQualityTier();

  useFrame((state) => {
    const time = state.clock.getElapsedTime();
    // Swinging motion (Ringing) — higher frequency for alert feel
    const swing = Math.sin(time * 7) * 0.35; 
    
    if (groupRef.current) {
      groupRef.current.rotation.z = swing;
      // Secondary tilt for extra character
      groupRef.current.rotation.x = Math.sin(time * 3.5) * 0.1; 
    }

    // Clapper swings in opposite phase with higher amplitude to "strike" walls
    if (clapperRef.current) {
      // Phase-shifted swing centered for proper interior movement
      // Amplitude reduced to 0.45 to stay within the bell's radius at all times
      const clapperSwing = Math.sin(time * 7 - 0.5) * 0.45;
      clapperRef.current.rotation.z = clapperSwing;
    }
  });

  return (
    <group>
      {/* Sound Waves (Disabled on Low Quality) */}
      {quality !== "low" && <SoundWaves color={color4} />}

      <group ref={groupRef}>
        <Suspense fallback={null}>
          <BellBody primaryColor={primaryColor} rimColor={color3} />
          
          <group ref={clapperRef} position={[0, 0.8, 0]}>
            <BellClapper color={accentColor} />
          </group>
        </Suspense>
      </group>

      {/* Internal Glow Light (High Quality Only) */}
      {quality === "high" && (
        <pointLight 
          position={[0, 0.4, 0]} 
          intensity={5} 
          distance={2} 
          color={primaryColor} 
        />
      )}
    </group>
  );
}

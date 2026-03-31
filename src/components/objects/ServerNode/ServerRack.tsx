import { useRef } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { RoundedBox } from "@react-three/drei";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface ServerRackProps {
  primaryColor: string;
  accentColor: string;
  color3?: string;
  color4?: string;
  animationIntensity: number;
}

export function ServerRack({
  primaryColor,
  accentColor,
  color3 = "#cbd5e1",
  color4 = "#334155",
  animationIntensity,
}: ServerRackProps) {
  const rackRef = useRef<THREE.Group>(null);
  const bladesRef = useRef<THREE.Group>(null);
  const reducedMotion = useReducedMotion();

  // Create a glassy grey material for the rack casing
  const rackMaterial = new THREE.MeshPhysicalMaterial({
    color: color3,
    metalness: 0.1,
    roughness: 0.3,
    clearcoat: 0.6,
    clearcoatRoughness: 0.2,
  });

  // Darker material for the front of the blades
  const bladeFrontMaterial = new THREE.MeshPhysicalMaterial({
    color: color4,
    metalness: 0.5,
    roughness: 0.2,
    clearcoat: 0.9,
  });

  useFrame(({ clock }) => {
    if (reducedMotion || !rackRef.current || !bladesRef.current) return;
    const t = clock.elapsedTime * animationIntensity;
    
    // Subtle breathing/pulsing effect on the whole rack
    const pulse = 1 + Math.sin(t * 1.5) * 0.005;
    rackRef.current.scale.set(pulse, pulse, pulse);
    
    // Blades slide slightly forward and back asynchronously
    bladesRef.current.children.forEach((blade, index) => {
      blade.position.z = Math.sin(t * 2.0 + index * 1.5) * 0.02 + 0.05;
    });
  });

  const numBlades = 3;
  const bladeHeight = 0.25;
  const gap = 0.08;
  const totalHeight = numBlades * bladeHeight + (numBlades - 1) * gap;

  return (
    <group ref={rackRef}>
      {/* Outer Casing / Frame */}
      <RoundedBox
        args={[1.4, totalHeight + 0.3, 1.2]}
        radius={0.08}
        smoothness={4}
        position={[0, totalHeight / 2 - 0.25, -0.1]}
      >
        <primitive object={rackMaterial} attach="material" />
      </RoundedBox>

      {/* Inner Blades */}
      <group ref={bladesRef}>
        {Array.from({ length: numBlades }).map((_, i) => {
          const yPos = (bladeHeight + gap) * i - (bladeHeight + gap);
          return (
            <group key={`blade-${i}`} position={[0, yPos + 0.3, 0.05]}>
              {/* Blade Body */}
              <RoundedBox args={[1.2, bladeHeight, 1.0]} radius={0.04} smoothness={2}>
                <primitive object={bladeFrontMaterial} attach="material" />
              </RoundedBox>

              {/* Status LEDs cluster */}
              <ServerLEDs accentColor={accentColor} baseDelay={i} timeScale={animationIntensity} />
              
              {/* Central Processor indicator glowing with primary color */}
              <mesh position={[0.1, 0, 0.51]}>
                <boxGeometry args={[0.2, 0.05, 0.01]} />
                <meshStandardMaterial color={primaryColor} emissive={primaryColor} emissiveIntensity={0.5} />
              </mesh>

              {/* Vents or subtle texture lines */}
              <mesh position={[0.4, 0, 0.51]}>
                <planeGeometry args={[0.2, 0.1]} />
                <meshBasicMaterial color="#1e293b" />
              </mesh>
            </group>
          );
        })}
      </group>

      {/* Network cable trunk in the back */}
      <mesh position={[0, totalHeight / 2 - 0.2, -0.6]}>
        <cylinderGeometry args={[0.1, 0.1, totalHeight + 0.1, 16]} />
        <meshPhysicalMaterial color={primaryColor} metalness={0.4} roughness={0.3} />
      </mesh>
    </group>
  );
}

// Indicator LEDs for a blade
function ServerLEDs({ accentColor, baseDelay, timeScale }: { accentColor: string, baseDelay: number, timeScale: number }) {
  const ledRef1 = useRef<THREE.Mesh>(null);
  const ledRef2 = useRef<THREE.Mesh>(null);
  const ledRef3 = useRef<THREE.Mesh>(null);
  
  const ledMaterial = new THREE.MeshBasicMaterial({ color: accentColor });
  // Add a slight glow effect to active LED material in real shader, but basic is fine here.
  const offMaterial = new THREE.MeshBasicMaterial({ color: "#475569" });

  useFrame(({ clock }) => {
    const t = clock.elapsedTime * timeScale;
    
    // Blink patterns based on noise/sine and offset per blade
    if (ledRef1.current) {
      const active = Math.sin(t * 5.0 + baseDelay) > 0;
      ledRef1.current.material = active ? ledMaterial : offMaterial;
    }
    
    if (ledRef2.current) {
      // Different blink frequency
      const active = Math.sin(t * 8.2 + baseDelay * 2.3) > 0.5;
      ledRef2.current.material = active ? ledMaterial : offMaterial;
    }
    
    if (ledRef3.current) {
      // Fast flickering for the third LED
      const active = Math.sin(t * 15.0 + baseDelay * 5.1) > 0.2;
      ledRef3.current.material = active ? ledMaterial : offMaterial;
    }
  });

  return (
    <group position={[-0.4, 0, 0.51]}>
      <mesh ref={ledRef1} position={[-0.1, 0, 0]}>
        <circleGeometry args={[0.025, 16]} />
      </mesh>
      <mesh ref={ledRef2} position={[0, 0, 0]}>
        <circleGeometry args={[0.025, 16]} />
      </mesh>
      <mesh ref={ledRef3} position={[0.1, 0, 0]}>
        <circleGeometry args={[0.025, 16]} />
      </mesh>
    </group>
  );
}

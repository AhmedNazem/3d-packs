import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface DatabaseStackProps {
  primaryColor: string;
  accentColor: string;
  animationIntensity?: number;
}

export function DatabaseStack({
  primaryColor,
  accentColor,
  animationIntensity = 1,
}: DatabaseStackProps) {
  const groupRef = useRef<THREE.Group>(null);
  const glowMatRef = useRef<THREE.MeshBasicMaterial>(null);
  const reducedMotion = useReducedMotion();

  // Pre-allocate geometries
  const diskGeo = useMemo(() => new THREE.CylinderGeometry(0.85, 0.85, 0.35, 48), []);
  const coreGeo = useMemo(() => new THREE.CylinderGeometry(0.7, 0.7, 0.15, 32), []);
  
  // Front panel items
  const panelGeo = useMemo(() => new THREE.PlaneGeometry(0.6, 0.12), []);
  const lightGeo = useMemo(() => new THREE.CircleGeometry(0.025, 16), []);
  const slotGeo = useMemo(() => new THREE.PlaneGeometry(0.2, 0.02), []);

  useFrame(({ clock }) => {
    if (reducedMotion || !glowMatRef.current) return;
    const t = clock.elapsedTime * animationIntensity;
    
    // Quick blinking pulse pattern common in servers
    // We use a combination of sine waves to create an irregular blink
    const active = Math.sin(t * 8) * Math.sin(t * 12) > 0.2 ? 1 : 0.4;
    glowMatRef.current.opacity = active;
  });

  const layers = 3;
  const layerHeight = 0.35;
  const gap = 0.15;
  const totalOffset = layerHeight + gap;

  return (
    <group ref={groupRef} position={[0, -0.1, 0]}>
      {Array.from({ length: layers }).map((_, i) => {
        // Stack bottom-up
        const yPos = i * totalOffset - totalOffset;
        
        return (
          <group key={i} position={[0, yPos, 0]}>
            {/* Main disk body */}
            <mesh geometry={diskGeo} castShadow receiveShadow>
              <meshStandardMaterial
                color={primaryColor}
                roughness={0.25}
                metalness={0.15}
              />
            </mesh>

            {/* Inner dark core (only for the top 2 disks connecting downwards) */}
            {i > 0 && (
              <mesh geometry={coreGeo} position={[0, -layerHeight / 2 - gap / 2, 0]} receiveShadow>
                <meshStandardMaterial color="#0f172a" roughness={0.6} metalness={0.3} />
              </mesh>
            )}

            {/* Front glossy panel */}
            {/* The radius is 0.85, so we place the plane just slightly outside at z=0.851 */}
            <group position={[0, 0, 0.851]}>
              <mesh geometry={panelGeo}>
                <meshStandardMaterial color="#0f172a" roughness={0.2} metalness={0.8} />
              </mesh>
              
              {/* Drive slots (horizontal dark lines) */}
              <mesh geometry={slotGeo} position={[-0.15, 0.02, 0.001]}>
                <meshBasicMaterial color="#000000" />
              </mesh>
              <mesh geometry={slotGeo} position={[-0.15, -0.02, 0.001]}>
                <meshBasicMaterial color="#000000" />
              </mesh>
              
              <mesh geometry={slotGeo} position={[0.15, 0.02, 0.001]}>
                <meshBasicMaterial color="#000000" />
              </mesh>
              <mesh geometry={slotGeo} position={[0.15, -0.02, 0.001]}>
                <meshBasicMaterial color="#000000" />
              </mesh>

              {/* Status lights */}
              {/* Power light (always on, dim) */}
              <mesh geometry={lightGeo} position={[-0.24, 0, 0.002]}>
                <meshBasicMaterial color={accentColor} toneMapped={false} transparent opacity={0.4} />
              </mesh>
              
              {/* Activity light (blinking - only on middle & top layers based on logic, or random) */}
              {i === 2 || i === 0 ? (
                <mesh geometry={lightGeo} position={[0.24, 0, 0.002]}>
                   <meshBasicMaterial ref={i === 2 ? glowMatRef : null} color={accentColor} transparent toneMapped={false} />
                </mesh>
              ) : (
                <mesh geometry={lightGeo} position={[0.24, 0, 0.002]}>
                  <meshBasicMaterial color={accentColor} toneMapped={false} transparent opacity={0.2} />
                </mesh>
              )}
            </group>
          </group>
        );
      })}
    </group>
  );
}

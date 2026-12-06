import { useRef, useMemo } from "react";
import * as THREE from "three";
import { useFrame } from "@react-three/fiber";
import { useReducedMotion } from "../../../hooks/useReducedMotion";

interface ArrowBodyProps {
  primaryColor: string;
  accentColor: string;
  animationIntensity: number;
}

/**
 * Flat rectangular 3D arrow pointing straight up, built with ExtrudeGeometry.
 *
 * Shape (Y axis, viewed from front):
 *
 *        ▲       ← pointed tip at (0, 1.40)
 *       ■■■
 *      ■■■■■     ← arrowhead wings (±0.17, y: 1.00→1.40)
 *       ■■■      ← thin shaft (±0.065, y: 0.00→1.00)
 *       ■■■
 *       ■■■
 *
 * Total height: 1.40  |  Extrude depth: 0.13
 * Long enough to span all 3 bars when tilted -45°.
 *
 * The bottom of the shaft is at local y=0. The parent (Icon28) places this
 * group above the tallest bar so it floats cleanly on top.
 *
 * On mount: arrow scales up from y=0 (bottom-pinned, ease-out cubic).
 * Idle:     emissive pulse on the arrowhead area.
 */
export function ArrowBody({ primaryColor, accentColor, animationIntensity }: ArrowBodyProps) {
  const arrowRef = useRef<THREE.Mesh>(null);
  const matRef = useRef<THREE.MeshStandardMaterial>(null);
  const progressRef = useRef(0);
  const reducedMotion = useReducedMotion();

  // Build once — thin arrow shape long enough to span all 3 bars at -45° tilt
  const geometry = useMemo(() => {
    const shape = new THREE.Shape();
    shape.moveTo(-0.065, 0);      // bottom-left shaft
    shape.lineTo(-0.065, 1.00);   // up thin shaft left side
    shape.lineTo(-0.17,  1.00);   // step out to left arrowhead wing
    shape.lineTo( 0.00,  1.40);   // diagonal up to pointed tip
    shape.lineTo( 0.17,  1.00);   // diagonal down to right wing
    shape.lineTo( 0.065, 1.00);   // step in to right shoulder
    shape.lineTo( 0.065, 0);      // down thin shaft right side
    shape.closePath();

    return new THREE.ExtrudeGeometry(shape, {
      depth: 0.13,
      bevelEnabled: true,
      bevelThickness: 0.018,
      bevelSize: 0.018,
      bevelSegments: 3,
    });
  }, []);

  useFrame(({ clock }, delta) => {
    if (reducedMotion) {
      progressRef.current = 1; // skip the mount animation: few frames may ever be rendered
    } else if (progressRef.current < 1) {
      progressRef.current = Math.min(1, progressRef.current + delta * 1.2);
    }
    const eased = 1 - Math.pow(1 - progressRef.current, 3);

    // Scale up from bottom — y=0 vertices stay fixed because 0 * scale = 0
    if (arrowRef.current) {
      arrowRef.current.scale.y = eased;
    }

    // Emissive pulse
    if (matRef.current && !reducedMotion) {
      const t = clock.elapsedTime * animationIntensity;
      const pulse = 0.15 + Math.sin(t * 2.1) * 0.15;
      matRef.current.emissiveIntensity = pulse * eased;
    }
  });

  return (
    // z=-0.065 centers the extruded depth (0→0.13 becomes -0.065→+0.065)
    <mesh ref={arrowRef} geometry={geometry} position={[0, 0, -0.065]} castShadow>
      <meshStandardMaterial
        ref={matRef}
        color={primaryColor}
        emissive={accentColor}
        emissiveIntensity={0.15}
        roughness={0.22}
        metalness={0.15}
      />
    </mesh>
  );
}

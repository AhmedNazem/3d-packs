import { RoundedBox } from '@react-three/drei';
import type { IconProps } from '../../../types/icon';

/**
 * WidgetCardBody: The main structural substrate for the Widget Card.
 * Uses a high-transmission MeshPhysicalMaterial for a "Glassmorphism" effect.
 * Adheres to Yara's "Senior 3D Designer" quality standards.
 */
export function WidgetCardBody({ primaryColor = "#60a5fa" }: Partial<IconProps>) {
  return (
    <group>
      {/* Main Glass Substrate */}
      <RoundedBox
        args={[2.2, 1.6, 0.15]} // Increased size: Width, Height, Depth
        radius={0.12} // Rounded corners
        smoothness={4}
        castShadow
        receiveShadow
      >
        <meshPhysicalMaterial
          color={primaryColor}
          roughness={0.05}
          metalness={0.1}
          transmission={0.6} // Glass effect
          thickness={1.5} // Refraction depth
          ior={1.45}
          attenuationDistance={1}
          attenuationColor={primaryColor}
          clearcoat={1}
          clearcoatRoughness={0.1}
          transparent
          opacity={0.9}
        />
      </RoundedBox>

      {/* Glossy Header Bar Area */}
      <mesh position={[0, 0.55, 0.08]}>
        <RoundedBox args={[2.0, 0.3, 0.05]} radius={0.05} smoothness={4}>
          <meshPhysicalMaterial
            color={primaryColor}
            transmission={0.8}
            roughness={0.1}
            transparent
            opacity={0.4}
          />
        </RoundedBox>
      </mesh>

      {/* Decorative Window Controls (OS-style dots for detail) */}
      <group position={[-0.8, 0.55, 0.11]}>
        <mesh position={[-0.1, 0, 0]}>
          <sphereGeometry args={[0.025, 16, 16]} />
          <meshStandardMaterial color="#ff5f56" emissive="#ff5f56" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0, 0, 0]}>
          <sphereGeometry args={[0.025, 16, 16]} />
          <meshStandardMaterial color="#ffbd2e" emissive="#ffbd2e" emissiveIntensity={0.5} />
        </mesh>
        <mesh position={[0.1, 0, 0]}>
          <sphereGeometry args={[0.025, 16, 16]} />
          <meshStandardMaterial color="#27c93f" emissive="#27c93f" emissiveIntensity={0.5} />
        </mesh>
      </group>
    </group>
  );
}

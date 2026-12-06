import { RoundedBox } from "@react-three/drei";
import { UserAvatar } from "./UserAvatar";

interface ProfileCardProps {
  primaryColor: string;
  accentColor: string;
}

/** ProfileCard: an ID-style card with an avatar, two text lines and a status dot. */
export function ProfileCard({ primaryColor, accentColor }: ProfileCardProps) {
  return (
    <group>
      <RoundedBox args={[1.7, 2.1, 0.14]} radius={0.07} smoothness={4} castShadow receiveShadow>
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.1} />
      </RoundedBox>

      <group position={[0, 0.24, 0.08]} scale={0.72}>
        <UserAvatar primaryColor={primaryColor} />
      </group>

      {/* Name and role lines */}
      <RoundedBox args={[1.05, 0.12, 0.06]} radius={0.03} position={[0, -0.5, 0.08]}>
        <meshStandardMaterial color="#cbd5e1" roughness={0.5} />
      </RoundedBox>
      <RoundedBox args={[0.65, 0.09, 0.06]} radius={0.03} position={[0, -0.72, 0.08]}>
        <meshStandardMaterial color="#64748b" roughness={0.5} />
      </RoundedBox>

      <mesh position={[0.6, 0.8, 0.09]}>
        <sphereGeometry args={[0.09, 24, 24]} />
        <meshStandardMaterial color={accentColor} emissive={accentColor} emissiveIntensity={0.5} />
      </mesh>
    </group>
  );
}

// IconBackdrop component

interface IconBackdropProps {
  color?: string;
  radius?: number;
}

/**
 * IconBackdrop: A circular shield positioned behind the icon.
 * Enhances contrast and matches the "grey bg" style of the reference image.
 */
export function IconBackdrop({
  color = "#94a3b8",
  radius = 1.3,
}: IconBackdropProps) {
  return (
    <mesh position={[0, 0, -0.2]} receiveShadow>
      <circleGeometry args={[radius, 64]} />
      <meshStandardMaterial
        color={color}
        roughness={0.8}
        metalness={0.1}
        transparent
        opacity={0.9}
      />
    </mesh>
  );
}

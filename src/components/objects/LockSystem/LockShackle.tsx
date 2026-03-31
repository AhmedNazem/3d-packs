interface LockShackleProps {
  color?: string;
}

const ARC_R = 0.215;   // radius of the U-arc center line
const TUBE_R = 0.055;  // tube thickness
const ARC_Y = 0.22;    // height of arc center (sits just above body top)
const LEG_BOT_Y = -0.06; // legs dip slightly into body
const LEG_H = ARC_Y - LEG_BOT_Y;
const LEG_MID_Y = (ARC_Y + LEG_BOT_Y) / 2;

/**
 * U-shaped padlock shackle — silver-grey metallic bar arching above the body.
 * The arc uses a half-torus (thetaLength = PI) in the XY plane, giving the
 * classic ∩ silhouette when viewed from the front. Two cylinder legs drop
 * from the arc ends into the lock body.
 */
export function LockShackle({ color = "#B8C4D4" }: LockShackleProps) {
  return (
    <group>
      {/* Top arc — half torus, XY plane, starts at +X, sweeps to -X through +Y */}
      <mesh castShadow position={[0, ARC_Y, 0]}>
        <torusGeometry args={[ARC_R, TUBE_R, 12, 48, Math.PI]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.55}
          envMapIntensity={0.6}
        />
      </mesh>

      {/* Left leg */}
      <mesh castShadow position={[-ARC_R, LEG_MID_Y, 0]}>
        <cylinderGeometry args={[TUBE_R, TUBE_R, LEG_H, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.55}
          envMapIntensity={0.6}
        />
      </mesh>

      {/* Right leg */}
      <mesh castShadow position={[ARC_R, LEG_MID_Y, 0]}>
        <cylinderGeometry args={[TUBE_R, TUBE_R, LEG_H, 16]} />
        <meshStandardMaterial
          color={color}
          roughness={0.2}
          metalness={0.55}
          envMapIntensity={0.6}
        />
      </mesh>
    </group>
  );
}

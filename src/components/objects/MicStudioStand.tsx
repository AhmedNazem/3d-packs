export function MicStudioStand() {
  return (
    <group position={[0, 0.2, 0]}>
      {/* 1. Chrome Pivot Cylinders */}
      <mesh rotation={[0, Math.PI / 2, 0]}>
        <cylinderGeometry args={[0.04, 0.04, 0.74, 16]} />
        <meshPhysicalMaterial color="#94a3b8" metalness={0.95} roughness={0.05} />
      </mesh>
      
      {/* 2. Side Adjustment Knobs */}
      <mesh position={[0.37, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.08, 32]} />
          <meshPhysicalMaterial color="#475569" metalness={0.8} roughness={0.1} />
      </mesh>
      <mesh position={[-0.37, 0, 0]} rotation={[0, 0, Math.PI / 2]}>
          <cylinderGeometry args={[0.1, 0.1, 0.08, 32]} />
          <meshPhysicalMaterial color="#475569" metalness={0.8} roughness={0.1} />
      </mesh>

      {/* 3. U-Shape Chrome Yoke */}
      <mesh rotation={[Math.PI / 2, 0, 0]}>
        <torusGeometry args={[0.4, 0.05, 16, 64, Math.PI]} />
        <meshPhysicalMaterial
          color="#cbd5e1"
          metalness={1}
          roughness={0.05}
          clearcoat={1}
        />
      </mesh>

      {/* 4. Weighted Studio Support Pole */}
      <group position={[0, -0.45, 0]}>
          <mesh>
              <cylinderGeometry args={[0.04, 0.04, 0.5, 16]} />
              <meshPhysicalMaterial color="#94a3b8" metalness={0.9} roughness={0.1} />
          </mesh>
          <mesh position={[0, -0.35, 0]}>
              <cylinderGeometry args={[0.12, 0.2, 0.2, 32]} />
              <meshPhysicalMaterial color="#1e293b" roughness={0.3} metalness={0.5} />
          </mesh>
      </group>
    </group>
  );
}

import * as THREE from "three";

const PIN_OFFSETS = [-0.5, 0, 0.5];
const CHIP_EDGE = 0.7;

/**
 * Circuit traces around a square chip: three per side. The middle one runs straight out,
 * the outer two fan away from it, so the end pads never overlap.
 */
export function createChipTraces() {
  const positions: number[] = [];
  const progress: number[] = [];
  const pads: THREE.Vector3[] = [];
  const segments: THREE.Matrix4[] = [];

  for (let side = 0; side < 4; side++) {
    const turn = new THREE.Matrix4().makeRotationY((side * Math.PI) / 2);
    for (const offset of PIN_OFFSETS) {
      const path = (
        offset === 0
          ? [[CHIP_EDGE, 0], [1.45, 0]]
          : [[CHIP_EDGE, offset], [0.95, offset], [1.2, offset * 1.5], [1.4, offset * 1.5]]
      ).map(([x, z]) => new THREE.Vector3(x, 0, z).applyMatrix4(turn));

      for (let i = 1; i < path.length; i++) {
        const [a, b] = [path[i - 1], path[i]];
        const direction = b.clone().sub(a);
        const rotation = new THREE.Quaternion().setFromUnitVectors(
          new THREE.Vector3(1, 0, 0),
          direction.clone().normalize(),
        );
        segments.push(
          new THREE.Matrix4().compose(
            a.clone().lerp(b, 0.5),
            rotation,
            new THREE.Vector3(direction.length() + 0.03, 0.03, 0.04),
          ),
        );
        positions.push(...a.toArray(), ...b.toArray());
        progress.push((i - 1) / (path.length - 1), i / (path.length - 1));
      }
      pads.push(path[path.length - 1]);
    }
  }

  const pulseGeometry = new THREE.BufferGeometry();
  pulseGeometry.setAttribute("position", new THREE.Float32BufferAttribute(positions, 3));
  pulseGeometry.setAttribute("lineProgress", new THREE.Float32BufferAttribute(progress, 1));
  return { pulseGeometry, pads, segments };
}

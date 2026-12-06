import * as THREE from "three";

const ROWS = [0.75, 0.25, -0.25, -0.75];
const END_X = 1.25;

export interface FlowBranch {
  curve: THREE.CubicBezierCurve3;
  /** Position of the data block or result node at the outer end. */
  end: [number, number, number];
  isInput: boolean;
}

/** Four inputs flow into a central core, and four results flow out of it. */
export function createLearningFlow(): FlowBranch[] {
  return [true, false].flatMap((isInput) =>
    ROWS.map((y) => {
      const side = isInput ? -1 : 1;
      const points = [
        new THREE.Vector3(side * END_X, y, 0),
        new THREE.Vector3(side * 0.75, y, 0),
        new THREE.Vector3(side * 0.75, y * 0.3, 0),
        new THREE.Vector3(side * 0.3, y * 0.3, 0),
      ];
      // Curves run in the direction the data travels.
      const [a, b, c, d] = isInput ? points : points.reverse();
      return { curve: new THREE.CubicBezierCurve3(a, b, c, d), end: [side * END_X, y, 0], isInput };
    }),
  );
}

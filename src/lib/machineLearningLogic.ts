import * as THREE from "three";

/**
 * Procedural Geometry Generation for Machine Learning Icon
 * Generates both Circuit (Left) and Neural (Right) brain halves.
 * 
 * Includes deterministic random function to ensure React purity.
 */
export function generateMachineLearningBrain() {
  const cVertices: number[] = [];
  const cLineProgress: number[] = [];
  const nVertices: number[] = [];
  const nLineProgress: number[] = [];
  const nodes: [number, number, number][] = [];
  const ics: [number, number, number][] = [];

  // --- Deterministic Random System (Ensures React Purity) ---
  let seed = 42;
  const rnd = () => {
    const x = Math.sin(seed++) * 10000;
    return x - Math.floor(x);
  };

  // Brain silhouette function (approximate)
  const getBrainWidth = (y: number) => {
    const normalizedY = (y + 1.2) / 2.4; // 0 to 1
    return (
      Math.sin(normalizedY * Math.PI) *
      1.4 *
      (0.8 + Math.pow(normalizedY, 0.5) * 0.4)
    );
  };

  // --- Circuit Logic (Left) ---
  const addCircuitPath = (startY: number) => {
    const xStart = -0.15;
    const maxWidth = getBrainWidth(startY);
    const xEnd = -0.2 - rnd() * maxWidth * 0.8;
    const yEnd = startY + (rnd() - 0.5) * 0.6;
    const xMid = xStart - (xStart - xEnd) * 0.5;

    // Horizontal -> Vertical -> Horizontal (Manhattan)
    cVertices.push(xStart, startY, 0, xMid, startY, 0);
    cLineProgress.push(0, 0.3);

    cVertices.push(xMid, startY, 0, xMid, yEnd, 0);
    cLineProgress.push(0.3, 0.7);

    cVertices.push(xMid, yEnd, 0, xEnd, yEnd, 0);
    cLineProgress.push(0.7, 1.0);

    if (rnd() > 0.6) ics.push([xMid, yEnd, 0]);
    nodes.push([xEnd, yEnd, 0]);
  };

  // --- Neural Logic (Right) ---
  const addNeuralBranch = (startY: number) => {
    const xStart = 0.15;
    const maxWidth = getBrainWidth(startY);
    const xEnd = 0.2 + rnd() * maxWidth * 0.8;
    const yEnd = startY + (rnd() - 0.5) * 1.2;

    const cp1x = xStart + (xEnd - xStart) * 0.4;
    const cp1y = startY;
    const cp2x = xStart + (xEnd - xStart) * 0.6;
    const cp2y = yEnd;

    const curve = new THREE.CubicBezierCurve3(
      new THREE.Vector3(xStart, startY, 0),
      new THREE.Vector3(cp1x, cp1y, 0),
      new THREE.Vector3(cp2x, cp2y, 0),
      new THREE.Vector3(xEnd, yEnd, 0),
    );

    const points = curve.getPoints(12);
    for (let i = 0; i < points.length - 1; i++) {
      nVertices.push(
        points[i].x,
        points[i].y,
        points[i].z,
        points[i + 1].x,
        points[i + 1].y,
        points[i + 1].z,
      );
      nLineProgress.push(i / points.length, (i + 1) / points.length);
    }

    nodes.push([xEnd, yEnd, 0]);
  };

  // Generate balanced paths
  for (let i = 0; i < 16; i++) {
    const y = (i / 15 - 0.5) * 2.2;
    addCircuitPath(y);
    addNeuralBranch(y);
  }

  // Create THREE.BufferGeometry
  const circuitGeo = new THREE.BufferGeometry();
  circuitGeo.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(cVertices, 3),
  );
  circuitGeo.setAttribute(
    "lineProgress",
    new THREE.Float32BufferAttribute(cLineProgress, 1),
  );

  const neuralGeo = new THREE.BufferGeometry();
  neuralGeo.setAttribute(
    "position",
    new THREE.Float32BufferAttribute(nVertices, 3),
  );
  neuralGeo.setAttribute(
    "lineProgress",
    new THREE.Float32BufferAttribute(nLineProgress, 1),
  );

  return { circuitGeo, neuralGeo, nodePositions: nodes, icPositions: ics };
}

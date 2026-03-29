// --- TOPOLOGY DEFINITION ---
// We map out 4 layers in 3D: Input, Hidden 1, Hidden 2, Output
export type LayerConfig = { cols: number; rows: number; x: number; isLarge: boolean };

export const NEURAL_LAYERS: LayerConfig[] = [
  { cols: 3, rows: 3, x: -1.2, isLarge: false },
  { cols: 4, rows: 4, x: -0.4, isLarge: true },
  { cols: 4, rows: 4, x: 0.4, isLarge: true },
  { cols: 2, rows: 2, x: 1.2, isLarge: false },
];

/** 
 * Generate network topology: positions and connections.
 * This function returns data used for InstancedMesh and LineSegments.
 */
export function generateNeuralTopology() {
  const positions: [number, number, number][] = [];
  const layerIndices: number[] = [];
  const layerBoundaries: number[] = [0];

  let nodeCount = 0;

  // 1. Generate node positions per layer
  NEURAL_LAYERS.forEach((layer, layerIdx) => {
    const { cols, rows, x } = layer;
    const spacing = 0.35;
    const yOffset = ((rows - 1) * spacing) / 2;
    const zOffset = ((cols - 1) * spacing) / 2;

    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const y = -yOffset + r * spacing;
        const z = -zOffset + c * spacing;
        
        // Add slight deterministic organic jitter
        const jitterY = Math.sin(r * 4.2 + c * 1.5) * 0.06;
        const jitterZ = Math.cos(r * 2.1 + c * 3.3) * 0.06;

        positions.push([x, y + jitterY, z + jitterZ]);
        layerIndices.push(layerIdx);
      }
    }
    nodeCount += rows * cols;
    layerBoundaries.push(nodeCount);
  });

  // 2. Generate line connection points (for lineSegments)
  const linePoints: number[] = [];
  for (let l = 0; l < NEURAL_LAYERS.length - 1; l++) {
    const startIdx = layerBoundaries[l];
    const endIdx = layerBoundaries[l + 1];
    const nextStartIdx = layerBoundaries[l + 1];
    const nextEndIdx = layerBoundaries[l + 2];

    for (let i = startIdx; i < endIdx; i++) {
      for (let j = nextStartIdx; j < nextEndIdx; j++) {
        // Drop some connections deterministically to reduce visual clutter
        const drop = Math.sin(i * 12.4 + j * 5.1) > 0.6;
        if (!drop || Math.abs(i - j) % 2 === 0) {
          const p1 = positions[i];
          const p2 = positions[j];
          linePoints.push(...p1, ...p2);
        }
      }
    }
  }

  return { positions, linePoints, layerIndices };
}

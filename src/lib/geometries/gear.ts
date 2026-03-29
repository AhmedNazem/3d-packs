import * as THREE from "three";

/**
 * Creates a procedural 2D gear shape with teeth.
 * @param innerRadius - Radius where teeth start
 * @param outerRadius - Radius where teeth end
 * @param teeth - Number of teeth
 * @param holeRadius - Radius of the central hole
 */
export function createGearShape(
  innerRadius: number,
  outerRadius: number,
  teeth: number,
  holeRadius: number,
) {
  const shape = new THREE.Shape();
  const angleStep = (Math.PI * 2) / teeth;
  const toothWidth = angleStep * 0.4; // Slightly narrower than the step

  for (let i = 0; i < teeth; i++) {
    const angle = i * angleStep;

    // Tooth start
    const x1 = Math.cos(angle - toothWidth) * innerRadius;
    const y1 = Math.sin(angle - toothWidth) * innerRadius;

    // Tooth outer start
    const x2 = Math.cos(angle - toothWidth * 0.7) * outerRadius;
    const y2 = Math.sin(angle - toothWidth * 0.7) * outerRadius;

    // Tooth outer end
    const x3 = Math.cos(angle + toothWidth * 0.7) * outerRadius;
    const y3 = Math.sin(angle + toothWidth * 0.7) * outerRadius;

    // Tooth end
    const x4 = Math.cos(angle + toothWidth) * innerRadius;
    const y4 = Math.sin(angle + toothWidth) * innerRadius;

    if (i === 0) {
      shape.moveTo(x1, y1);
    } else {
      shape.lineTo(x1, y1);
    }

    shape.lineTo(x2, y2);
    shape.lineTo(x3, y3);
    shape.lineTo(x4, y4);
  }

  shape.closePath();

  // Add the central hole
  const hole = new THREE.Path();
  hole.absarc(0, 0, holeRadius, 0, Math.PI * 2, true);
  shape.holes.push(hole);

  return shape;
}

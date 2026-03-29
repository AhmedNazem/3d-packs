import * as THREE from 'three';

/**
 * Shader: Circuit Flow
 * Description: Sweeps discrete "data pulses" along line segments.
 * Uniforms: uTime, uColor, uPulseColor
 */
export const CircuitFlowShader = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color('#334155') },
    uPulseColor: { value: new THREE.Color('#38bdf8') },
  },
  vertexShader: `
    varying float vProgress;
    attribute float lineProgress; // 0 at chip, 1 at node

    void main() {
      vProgress = lineProgress;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    uniform vec3 uPulseColor;
    varying float vProgress;

    void main() {
      // Create multiple pulses moving along the line
      float move = fract(vProgress - uTime * 0.4);
      
      // Sharp pulse logic
      float pulse = smoothstep(0.8, 0.9, move) * smoothstep(1.0, 0.9, move);
      
      // Add a broader background glow
      float glow = smoothstep(0.6, 0.9, move) * 0.3;

      vec3 finalColor = mix(uColor, uPulseColor, pulse + glow);
      float alpha = 0.3 + pulse * 0.7;

      gl_FragColor = vec4(finalColor, alpha);
    }
  `,
};

export function createCircuitFlowMaterial(primaryColor: string, accentColor: string) {
  return new THREE.ShaderMaterial({
    ...CircuitFlowShader,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(primaryColor).multiplyScalar(0.3) },
      uPulseColor: { value: new THREE.Color(accentColor).multiplyScalar(1.5) },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

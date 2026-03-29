import * as THREE from 'three';

/**
 * Shader: Chip Data Activity
 * Description: Generates a grid-based flickers to represent high-frequency data processing.
 * Uniforms: uTime, uColor, uAccentColor
 */
export const ChipDataShader = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color('#334155') },
    uAccentColor: { value: new THREE.Color('#38bdf8') },
  },
  vertexShader: `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColor;
    uniform vec3 uAccentColor;
    varying vec2 vUv;

    // Simple pseudo-random function
    float random(vec2 st) {
      return fract(sin(dot(st.xy, vec2(12.9898, 78.233))) * 43758.5453123);
    }

    void main() {
      vec2 grid = vUv * 20.0;
      vec2 ipos = floor(grid); // integer grid cell
      
      // Random value per cell, varying over time
      float r = random(ipos + floor(uTime * 10.0));
      
      // Activity pulses
      float activity = step(0.95, r);
      
      // Base grid color
      vec3 finalColor = mix(uColor, uAccentColor, activity * 1.5);
      
      // Slight glow effect on active cells
      float alpha = 1.0;
      if (activity > 0.5) gl_FragColor = vec4(uAccentColor * 2.0, 1.0);
      else gl_FragColor = vec4(uColor, 0.8);
    }
  `,
};

export function createChipDataMaterial(primaryColor: string, accentColor: string) {
  return new THREE.ShaderMaterial({
    ...ChipDataShader,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(primaryColor).multiplyScalar(0.2) },
      uAccentColor: { value: new THREE.Color(accentColor) },
    },
    transparent: true,
  });
}

import * as THREE from 'three';

/** 
 * Modular Shader: Data Flow
 * Description: Sweeps glowing pulses across network connection lines.
 * Uniforms: uTime, uColorBase, uColorPulse
 * Varyings: vPos
 */
export const DataFlowShader = {
  uniforms: {
    uTime: { value: 0 },
    uColorBase: { value: new THREE.Color() },
    uColorPulse: { value: new THREE.Color() },
  },
  vertexShader: `
    varying vec3 vPos;
    void main() {
      vPos = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,
  fragmentShader: `
    uniform float uTime;
    uniform vec3 uColorBase;
    uniform vec3 uColorPulse;
    varying vec3 vPos;

    void main() {
      // Data flows along local X axis (-1.2 to +1.2 approx)
      float flowPos = (vPos.x + 1.2) / 2.4; 
      
      // Moving wave
      float wave = fract(flowPos - uTime * 0.5); 
      // Sharp pulse map
      float intensity = smoothstep(0.85, 0.95, wave) * smoothstep(1.0, 0.95, wave);

      // Add gentle broad glow
      float slowWave = sin(vPos.x * 2.0 - uTime * 2.0) * 0.5 + 0.5;

      vec3 finalColor = mix(uColorBase, uColorPulse, intensity + slowWave * 0.4);
      float alpha = 0.15 + intensity * 0.85;

      // Ensure no extreme values blow out bloom
      gl_FragColor = clamp(vec4(finalColor, alpha), 0.0, 50.0);
    }
  `,
};

/** Utility to create a cloned version of the material for a specific icon */
export function createDataFlowMaterial(primaryColor: string, accentColor: string) {
  return new THREE.ShaderMaterial({
    ...DataFlowShader,
    uniforms: {
      uTime: { value: 0 },
      uColorBase: { value: new THREE.Color(primaryColor).multiplyScalar(0.4) },
      uColorPulse: { value: new THREE.Color(accentColor).multiplyScalar(2.0) },
    },
    transparent: true,
    depthWrite: false,
    blending: THREE.AdditiveBlending,
  });
}

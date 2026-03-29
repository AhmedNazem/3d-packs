import * as THREE from 'three';

/**
 * Machine Learning Shader Collection
 * Optimized for Icon 06 Brain
 * Features: Data-pulse circuit, organic neural flow, and procedural binary character backdrop.
 */

export const createMachineLearningMaterial = (
  primaryColor: string, 
  accentColor: string,
  type: 'circuit' | 'neural' | 'binary'
) => {
  const color1 = new THREE.Color(primaryColor);
  const color2 = new THREE.Color(accentColor);

  const vertexShader = `
    varying vec2 vUv;
    varying float vProgress;
    varying vec3 vPosition;
    
    // For circuit/neural paths
    attribute float lineProgress;
    
    void main() {
      vUv = uv;
      vProgress = lineProgress;
      vPosition = position;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShaderByType = {
    circuit: `
      uniform float uTime;
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      varying vec2 vUv;
      varying float vProgress;

      void main() {
        // High-speed data packet travel
        float packetSize = 0.15;
        float speed = 1.5;
        float pulse = smoothstep(1.0 - packetSize, 1.0, 1.0 - abs(fract(vProgress - uTime * speed) * 2.0 - 1.0));
        
        // Base line glow
        float baseGlow = 0.2;
        
        vec3 finalColor = mix(uColor1, uColor2, pulse);
        float intensity = baseGlow + pulse * 2.5;
        
        gl_FragColor = vec4(finalColor * intensity, 0.9);
      }
    `,
    neural: `
      uniform float uTime;
      uniform vec3 uColor1;
      uniform vec3 uColor2;
      varying vec2 vUv;
      varying float vProgress;

      void main() {
        // Soft organic pulse with sine wave
        float flow = sin(vProgress * 8.0 - uTime * 3.0) * 0.5 + 0.5;
        float pulse = pow(flow, 3.0);
        
        vec3 finalColor = mix(uColor1, uColor2, vProgress);
        float intensity = 0.4 + pulse * 2.0;
        
        // Taper opacity at ends
        float alpha = smoothstep(0.0, 0.1, vProgress) * smoothstep(1.0, 0.9, vProgress);
        
        gl_FragColor = vec4(finalColor * intensity, alpha * 0.85);
      }
    `,
    binary: `
      uniform float uTime;
      uniform vec3 uColor1;
      varying vec2 vUv;

      // Procedural 0 and 1 drawing
      // returns 1.0 if inside the character shape, 0.0 otherwise
      float drawDigit(vec2 uv, bool isOne) {
        uv = fract(uv);
        if (isOne) {
          // Drawing '1' as a vertical bar
          return step(0.45, uv.x) * step(uv.x, 0.55) * step(0.1, uv.y) * step(uv.y, 0.9);
        } else {
          // Drawing '0' as a rectangle outline
          float box = step(0.35, uv.x) * step(uv.x, 0.65) * step(0.1, uv.y) * step(uv.y, 0.9);
          float inner = step(0.45, uv.x) * step(uv.x, 0.55) * step(0.2, uv.y) * step(uv.y, 0.8);
          return max(0.0, box - inner);
        }
      }

      float rand(vec2 co) {
        return fract(sin(dot(co.xy ,vec2(12.9898,78.233))) * 43758.5453);
      }

      void main() {
        vec2 gridUv = vUv * vec2(20.0, 30.0);
        vec2 id = floor(gridUv);
        
        float r = rand(id);
        float digit = drawDigit(gridUv, r > 0.5);
        
        // Animate visibility / flicker
        float flicker = rand(id + floor(uTime * 3.0));
        float colAlpha = step(0.6, rand(id.xx + floor(uTime * 0.1))); // static columns move slow
        
        float finalAlpha = digit * (0.1 + flicker * 0.3) * colAlpha;
        
        // Depth fade
        finalAlpha *= (1.0 - length(vUv - 0.5) * 1.5);
        
        gl_FragColor = vec4(uColor1, finalAlpha);
      }
    `
  };

  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 },
      uColor1: { value: color1 },
      uColor2: { value: color2 },
    },
    vertexShader,
    fragmentShader: fragmentShaderByType[type],
    transparent: true,
    blending: THREE.AdditiveBlending,
    depthWrite: false,
  });
};

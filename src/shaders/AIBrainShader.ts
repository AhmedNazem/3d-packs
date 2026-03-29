import * as THREE from 'three';

/**
 * Shader: AI Brain
 * Description: High-tech brain shader with noise-driven folds and Fresnel glow.
 * Uniforms: uTime, uColor, uAccent, uPulse
 */
export const AIBrainShader = {
  uniforms: {
    uTime: { value: 0 },
    uColor: { value: new THREE.Color('#0ea5e9') },
    uAccent: { value: new THREE.Color('#d946ef') },
    uPulse: { value: 0.0 },
  },
  vertexShader: `
    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying vec2 vUv;
    varying float vNoise;

    uniform float uTime;
    uniform float uPulse;

    // Simple noise for brain folds
    float mod289(float x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
    vec4 mod289(vec4 x){return x - floor(x * (1.0 / 289.0)) * 289.0;}
    vec4 perm(vec4 x){return mod289(((x * 34.0) + 1.0) * x);}

    float noise(vec3 p){
        vec3 a = floor(p);
        vec3 d = p - a;
        d = d * d * (3.0 - 2.0 * d);

        vec4 b = a.xxyy + vec4(0.0, 1.0, 0.0, 1.0);
        vec4 k1 = perm(b.xyxy);
        vec4 k2 = perm(k1.xyxy + b.zzww);

        vec4 c = k2 + a.zzzz;
        vec4 k3 = perm(c);
        vec4 k4 = perm(c + 1.0);

        vec4 o1 = fract(k3 * (1.0 / 41.0));
        vec4 o2 = fract(k4 * (1.0 / 41.0));

        vec4 o3 = o2 * d.z + o1 * (1.0 - d.z);
        vec2 o4 = o3.yw * d.x + o3.xz * (1.0 - d.x);

        return o4.y * d.y + o4.x * (1.0 - d.y);
    }

    void main() {
      vUv = uv;
      vNormal = normalize(normalMatrix * normal);
      vec4 worldPosition = modelMatrix * vec4(position, 1.0);
      vViewDir = normalize(cameraPosition - worldPosition.xyz);

      // Create brain folds using noise
      float n = noise(position * 4.0 + uTime * 0.2);
      vNoise = n;
      
      // Disrupt the mesh slightly for that organic brain look
      vec3 newPosition = position + normal * n * 0.08 * (1.0 + uPulse * 0.5);
      
      gl_Position = projectionMatrix * modelViewMatrix * vec4(newPosition, 1.0);
    }
  `,
  fragmentShader: `
    uniform vec3 uColor;
    uniform vec3 uAccent;
    uniform float uTime;
    uniform float uPulse;

    varying vec3 vNormal;
    varying vec3 vViewDir;
    varying float vNoise;

    void main() {
      // Fresnel effect for glow
      float fresnel = pow(1.0 - dot(vNormal, vViewDir), 3.0);
      
      // Pulse glow driven by uPulse (0-1)
      float pulseGlow = uPulse * 0.4;
      
      // Subtle color variation based on noise
      vec3 finalColor = mix(uColor, uAccent, vNoise * 0.3 + fresnel);
      
      // Add thinking pulses
      float glow = fresnel * 1.5 + pulseGlow;
      
      gl_FragColor = vec4(finalColor + (uAccent * glow), 0.95);
    }
  `,
};

export function createAIBrainMaterial(primaryColor: string, accentColor: string) {
  return new THREE.ShaderMaterial({
    ...AIBrainShader,
    uniforms: {
      uTime: { value: 0 },
      uColor: { value: new THREE.Color(primaryColor) },
      uAccent: { value: new THREE.Color(accentColor) },
      uPulse: { value: 0 },
    },
    transparent: true,
    depthWrite: true,
  });
}

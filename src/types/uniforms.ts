import * as THREE from 'three';

/** 
 * Typed Uniforms for the Data Flow Shader.
 * Used by Icon03_NeuralNetwork 
 */
export interface DataFlowUniforms {
  [key: string]: THREE.IUniform;
  uTime: { value: number };
  uColorBase: { value: THREE.Color };
  uColorPulse: { value: THREE.Color };
}

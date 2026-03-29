export interface IconProps {
  /** The main color of the glossy plastic body. Default: '#0ea5e9' */
  primaryColor?: string;
  
  /** The color of the glowing nodes, eyes, and screens. Default: '#d946ef' */
  accentColor?: string;
  
  /** The overall scale multiplier of the 3D object. Default: 1 */
  scale?: number;
  
  /** Speed multiplier for any internal animations (like pulsing nodes). Default: 1 */
  animationIntensity?: number;
}

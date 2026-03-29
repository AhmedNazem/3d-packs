export type QualityTier = "low" | "medium" | "high";

export interface QualityConfig {
  shadows: boolean;
  antialias: boolean;
  dpr: number | [number, number];
  postProcessing: string[];
  particleCount: number;
  textureSize: number;
  frameloop: "demand" | "always";
}

export const qualityConfig: Record<QualityTier, QualityConfig> = {
  low: {
    shadows: false,
    antialias: false,
    dpr: 0.75,
    postProcessing: [],
    particleCount: 5000,
    textureSize: 512,
    frameloop: "demand",
  },
  medium: {
    shadows: true,
    antialias: true,
    dpr: 1.0,
    postProcessing: ["bloom"],
    particleCount: 50000,
    textureSize: 1024,
    frameloop: "demand",
  },
  high: {
    shadows: true,
    antialias: true,
    dpr: window.devicePixelRatio ? Math.min(window.devicePixelRatio, 2) : 2,
    postProcessing: ["bloom", "ssao", "dof"],
    particleCount: 500000,
    textureSize: 2048,
    frameloop: "always",
  },
};

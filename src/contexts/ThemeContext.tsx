import { createContext, useContext, useState, type ReactNode } from "react";

export interface ThemeConfig {
  // Colors
  primaryColor: string;
  accentColor: string;
  // Extra per-icon color slots (used by multi-segment icons like Pie Chart)
  color3: string;
  color4: string;

  // Animation
  animationIntensity: number; // 0 – 2

  // Lighting
  ambientIntensity: number;     // 0 – 2  (default 0.4)
  mainLightIntensity: number;   // 0 – 3  (default 1.5)
  rimLightIntensity: number;    // 0 – 2  (default 0.5)
  environmentIntensity: number; // 0 – 2  (default 0.7)

  // Post-processing
  bloomIntensity: number; // 0 – 3  (default 0.6)
}

export const DEFAULT_THEME: ThemeConfig = {
  primaryColor: "#0ea5e9",
  accentColor: "#d946ef",
  color3: "#7c3aed",
  color4: "#a78bfa",
  animationIntensity: 1,
  ambientIntensity: 0.4,
  mainLightIntensity: 1.5,
  rimLightIntensity: 0.5,
  environmentIntensity: 0.7,
  bloomIntensity: 0.6,
};

export interface ThemePreset {
  name: string;
  theme: ThemeConfig;
}

export const THEME_PRESETS: ThemePreset[] = [
  { name: "Cyber Blue", theme: { ...DEFAULT_THEME } },
  {
    name: "Neon Green",
    theme: { ...DEFAULT_THEME, primaryColor: "#22c55e", accentColor: "#84cc16" },
  },
  {
    name: "Fire",
    theme: { ...DEFAULT_THEME, primaryColor: "#f97316", accentColor: "#ef4444" },
  },
  {
    name: "Purple Haze",
    theme: { ...DEFAULT_THEME, primaryColor: "#a855f7", accentColor: "#6366f1" },
  },
  {
    name: "Gold Rush",
    theme: { ...DEFAULT_THEME, primaryColor: "#eab308", accentColor: "#f97316" },
  },
  {
    name: "Ice",
    theme: { ...DEFAULT_THEME, primaryColor: "#67e8f9", accentColor: "#bae6fd" },
  },
];

interface ThemeContextValue {
  theme: ThemeConfig;
  setTheme: (theme: ThemeConfig) => void;
  updateTheme: (partial: Partial<ThemeConfig>) => void;
  resetTheme: () => void;
}

const ThemeContext = createContext<ThemeContextValue | null>(null);

export function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setThemeState] = useState<ThemeConfig>(DEFAULT_THEME);

  const setTheme = (t: ThemeConfig) => setThemeState(t);
  const updateTheme = (partial: Partial<ThemeConfig>) =>
    setThemeState((prev) => ({ ...prev, ...partial }));
  const resetTheme = () => setThemeState(DEFAULT_THEME);

  return (
    <ThemeContext.Provider value={{ theme, setTheme, updateTheme, resetTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

export function useTheme(): ThemeContextValue {
  const ctx = useContext(ThemeContext);
  if (!ctx) throw new Error("useTheme must be used inside <ThemeProvider>");
  return ctx;
}
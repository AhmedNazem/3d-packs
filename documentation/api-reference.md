# ⚙️ API Reference

Each icon in this pack is a reusable React component that implements a standardized interface. This ensures that you can dynamically update your entire UI's theme with a single set of props.

## 🧱 The `IconProps` Interface

All icon components (e.g., `Icon01_AIChatbot`, `Icon12_UserProfile`) accept the following props:

| Prop | Type | Default | Description |
|---|---|---|---|
| `primaryColor` | `string` | `'#0ea5e9'` | The main color of the glossy plastic body. |
| `accentColor` | `string` | `'#d946ef'` | The color of glowing nodes, eyes, screens, and accents. |
| `color3` | `string` | `undefined` | Optional third color for multi-segment icons (e.g., charts). |
| `color4` | `string` | `undefined` | Optional fourth color for multi-segment icons. |
| `scale` | `number` | `1` | The overall scale multiplier of the 3D object. |
| `animationIntensity` | `number` | `1` | Speed multiplier for internal animations (e.g., pulsing, blinking). |

## 📦 Basic Usage

To use an icon in your React (R3F) project, simply import it and drop it into a `<Canvas />`.

```tsx
import { Canvas } from "@react-three/fiber";
import { Icon01_AIChatbot } from "./components/icons/Icon01_AIChatbot";

function MyApp() {
  return (
    <Canvas camera={{ position: [5, 4, 6] }}>
      <ambientLight intensity={0.5} />
      <Icon01_AIChatbot 
        primaryColor="#7c3aed" 
        accentColor="#10b981" 
        scale={1.2}
      />
    </Canvas>
  );
}
```

## 🛠️ Dynamic Re-theming

You can easily bind these props to a state manager (like Zustand, Redux, or React Context) to allow real-time theme changes.

```tsx
const { primary, accent } = useMyThemeStore();

return (
  <Icon22_LockSystem 
    primaryColor={primary} 
    accentColor={accent} 
  />
);
```

## ⚠️ Important Note on Context

These icons are designed to be used inside a **React Three Fiber `<Canvas />`**. They rely on R3F hooks (like `useFrame`) and Three.js primitives. They will NOT work if rendered directly in a regular HTML `div` outside of a canvas.

---

> [!CAUTION]
> Avoid over-scaling. These icons are performance-tuned for a base scale of `1`. Excessive scaling (e.g., `scale={10}`) may cause shadow clipping or floating-point precision issues.

# 🏗️ Project Architecture

The **AI SaaS 3D Icons Pack** is built with a modern, performance-first React-Three-Fiber (R3F) architecture. This approach ensures that the icons are not just static assets, but interactive, dynamic components that can be easily integrated and customized.

## 🛠️ Technology Stack

| Layer | Technology |
|---|---|
| **Vite** | Build tool and dev server |
| **React (v19)** | UI framework |
| **Three.js** | WebGL graphics engine |
| **@react-three/fiber** | React-idiomatic Three.js wrapper |
| **@react-three/drei** | Helper hooks and components for R3F |
| **postprocessing** | Bloom effect in the showcase |

## 📂 Core Folder Structure

```text
src/
├── components/
│   ├── icons/       # The 30 standardized R3F icon components
│   └── ui/          # Standardized UI elements (frosted glass panels, etc.)
├── scenes/          # Scene compositions (Showcase, AIChatbotScene, etc.)
├── types/           # Shared TypeScript interfaces (IconProps, etc.)
├── shaders/         # Custom GLSL shaders for materials and backgrounds
├── hooks/           # Custom React hooks (useReducedMotion, useQualityTier)
└── lib/             # Geometry helpers and the icon registry
```

## 🧠 Core Principles

### 1. Procedural Geometry
Most icons in this pack are generated procedurally using mathematical primitives. This allows for:
- **Infinitely Crisp Geometry**: No texture artifacts or low-poly jaggedness.
- **Dynamic Modification**: Easily change the number of segments, roundedness, or size via props.
- **Low File Size**: Minimal overhead compared to large GLTF/Binary files.

### 2. GPU-Aware Performance
The showcase uses `detect-gpu` to dynamically adjust rendering quality:
- **High Tier**: Full post-processing (Bloom) and DPR (Device Pixel Ratio) of 2.
- **Mid/Low Tier**: Disabled post-processing, simplified materials, and capped DPR (0.75 - 1.0).

### 3. Modular Scenes
Every icon is self-contained. The `ShowcaseScene.tsx` acts as the master orchestrator, handling camera transitions and selection logic, while individual icons handle their own internal animations (pulses, rotations, etc.).

---

> [!IMPORTANT]
> **File Size Rule**: Icon files should stay under 170 lines to maintain maintainability and logical separation.

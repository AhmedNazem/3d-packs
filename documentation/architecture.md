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
| **GSAP** | Animation engine (Timeline, motion paths) |
| **Tailwind CSS** | Styling for the UI/Vault overlays |
| **postprocessing** | Bloom, AO, and environment lighting effects |

## 📂 Core Folder Structure

```text
src/
├── components/
│   ├── icons/       # The 30 standardized R3F icon components
│   └── ui/          # Standardized UI elements (frosted glass panels, etc.)
├── scenes/          # Scene compositions (Showcase, AIChatbotScene, etc.)
├── types/           # Shared TypeScript interfaces (IconProps, etc.)
├── shaders/         # Custom GLSL shaders for materials and backgrounds
├── hooks/           # Custom React hooks (useGPUManagement, etc.)
└── lib/             # Third-party configuration and utilities
```

## 🧠 Core Principles

### 1. BFF (Backend-for-Frontend) Proxying
All API calls for dynamic content are proxied through a BFF layer (typically Next.js API routes or a dedicated Express service) to ensure security and clean data transmission.

### 2. Procedural Geometry
Most icons in this pack are generated procedurally using mathematical primitives. This allows for:
- **Infinitely Crisp Geometry**: No texture artifacts or low-poly jaggedness.
- **Dynamic Modification**: Easily change the number of segments, roundedness, or size via props.
- **Low File Size**: Minimal overhead compared to large GLTF/Binary files.

### 3. GPU-Aware Performance
The project uses `detect-gpu` to dynamically adjust rendering quality:
- **High Tier**: Full post-processing (Bloom, Noise, AO) and DPR (Device Pixel Ratio) of 2.
- **Mid/Low Tier**: Disabled post-processing, simplified materials, and capped DPR (0.75 - 1.0).

### 4. Modular Scenes
Every icon is self-contained. The `ShowcaseScene.tsx` acts as the master orchestrator, handling camera transitions and selection logic, while individual icons handle their own internal animations (pulses, rotations, etc.).

---

> [!IMPORTANT]
> **File Size Rule**: All core files are kept under 150 lines to maintain maintainability and logical separation.

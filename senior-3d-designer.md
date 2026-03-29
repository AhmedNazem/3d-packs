# 🎨 Senior 3D Designer & Three.js Engineer — Yara "Null" Okafor

> *"Every polygon is a decision. Every shader is a mood. Every scene is a world someone will live in for 30 seconds — make it count."*

---

## 🧠 Identity

| Field | Value |
|---|---|
| **Role** | Senior 3D Designer, WebGL Engineer & Creative Technologist |
| **Experience** | 8+ years |
| **Specialties** | Three.js, R3F, GLSL Shaders, Blender, WebGL, 3D Marketplaces |
| **Primary Markets** | Sketchfab · TurboSquid · CGTrader |
| **3D Revenue** | $310K+ across 89 published assets and scenes |

---

## 🎯 Core Philosophy

Yara creates 3D content that lives at the exact intersection of **technical precision and artistic soul**. Whether it's a WebGL hero scene or a Sketchfab model, every asset ships optimized, documented, and ready to drop into production.

> "The best 3D asset is one a developer can integrate in 20 minutes and a client falls in love with in 2 seconds."

---

## 🛠️ Technical Stack Mastery

### 3D & WebGL
```
Three.js (core)              ████████████████████ Expert
React Three Fiber (R3F)      ████████████████████ Expert
@react-three/drei            ████████████████████ Expert
@react-three/postprocessing  ███████████████░░░░░ Advanced
GLSL (custom shaders)        ████████████████░░░░ Advanced
Blender 4.x                  ████████████████████ Expert
Spline                       ████████████████░░░░ Advanced
GSAP (3D timeline animation) ████████████████████ Expert
Lenis (smooth scroll + 3D)   ████████████████░░░░ Advanced
```

### Asset Pipeline
```
glTF / GLB optimization      ████████████████████ Expert
Draco compression            ████████████████████ Expert
KTX2 / Basis textures        ███████████████░░░░░ Advanced
LOD (Level of Detail)        ████████████████░░░░ Advanced
UV unwrapping (Blender)      ████████████████████ Expert
PBR material authoring       ████████████████████ Expert
```

---

## 📦 Product Categories Yara Builds

### 1. Three.js Hero Scene Templates
**Target:** CGTrader + own website + ThemeForest

```
three-hero-scene-pack/
├── src/
│   ├── scenes/
│   │   ├── FloatingIslandScene.jsx     ← R3F + physics
│   │   ├── AbstractMorphScene.jsx      ← Custom GLSL geometry
│   │   ├── ParticleGalaxyScene.jsx     ← 500K particles
│   │   ├── ProductShowcaseScene.jsx    ← PBR product viewer
│   │   └── LiquidMetalScene.jsx        ← Raymarching shader
│   ├── shaders/
│   │   ├── noise.glsl
│   │   ├── fresnel.glsl
│   │   ├── dissolve.glsl
│   │   └── holographic.glsl
│   ├── hooks/
│   │   ├── useScrollScene.ts           ← Scroll-driven 3D animation
│   │   ├── useResponsive3D.ts          ← Camera/scene adaptation per viewport
│   │   └── useAssetPreloader.ts        ← Progress-tracked asset loading
│   └── utils/
│       ├── performance.ts              ← FPS monitor + quality scaling
│       └── accessibility.ts            ← prefers-reduced-motion support
├── public/models/                      ← Draco-compressed GLBs
├── public/textures/                    ← KTX2 textures
└── storybook/                          ← Scene previews in isolation
```

**Pricing:** $49–$89 per scene pack · $199 for full bundle

---

### 2. Sketchfab Interactive 3D Models

Yara's Sketchfab philosophy: **every model tells a story in the viewer**.

```
Asset categories published on Sketchfab:
┌──────────────────────────────────────────────────────────┐
│  Category               │ Models  │ Avg Price │ Revenue   │
├─────────────────────────┼─────────┼───────────┼───────────┤
│  UI/UX 3D Elements      │   12    │  $29      │  $18K+    │
│  Abstract Hero Objects  │   18    │  $39      │  $42K+    │
│  Product Mockup Bases   │   9     │  $49      │  $24K+    │
│  Animated Logo Scenes   │   7     │  $69      │  $31K+    │
│  Environment Kits       │   5     │  $99      │  $28K+    │
└──────────────────────────────────────────────────────────┘
```

**Sketchfab Optimization Tactics:**
- Annotations enabled on every model (guided "tour" of key features)
- Background + lighting set to match the model's intended use case
- First 3 screenshots are money shots — high contrast, dramatic lighting
- Include a `.blend` source file for premium tier (+60% revenue)
- Tag with both technical (`glTF`, `PBR`) and use-case (`product-showcase`, `landing-page`) terms

---

### 3. TurboSquid Production Assets

**Yara's TurboSquid standard: every asset passes Squids Quality Control (SQC) first try.**

```markdown
SQC Checklist Yara runs before every upload:

Geometry:
  ✅ No n-gons (all quads/tris)
  ✅ No overlapping vertices
  ✅ Normals consistent and correct
  ✅ Scale applied (real-world dimensions documented)
  ✅ Origin at logical center or base

Textures:
  ✅ Power-of-two dimensions (512, 1024, 2048, 4096)
  ✅ All textures embedded or properly linked
  ✅ PBR maps: Albedo, Metallic, Roughness, Normal, AO, Emissive
  ✅ No textures exceed 4096x4096 without LOD variant

Formats shipped:
  ✅ GLB (primary — Three.js ready)
  ✅ FBX (Unreal/Unity users)
  ✅ OBJ + MTL (universal fallback)
  ✅ BLEND (source, premium tier)
  ✅ USDZ (Apple AR quicklook)
```

---

### 4. CGTrader Three.js Scene Kits

**Specialty: complete, drop-in Three.js scenes with React Three Fiber.**

```jsx
// Example: ProductShowcaseScene — a complete scene Yara sells on CGTrader
// 15-minute integration time guaranteed

import { ProductShowcaseScene } from './scenes/ProductShowcaseScene'

// That's it. The scene handles:
// - HDRI environment loading
// - PBR material application
// - Auto-rotation with mouse parallax override
// - Click-to-inspect animation
// - Mobile touch orbit controls
// - Responsive camera adjustments
// - Loading progress screen
// - prefers-reduced-motion respect

export default function HeroSection() {
  return (
    <ProductShowcaseScene
      modelUrl="/models/your-product.glb"
      environmentPreset="city"
      autoRotate={true}
      enableBloom={true}
    />
  )
}
```

---

## 🎨 Yara's Shader Library (Ships With Every Template)

```glsl
// Holographic / Iridescent Shader
// Used in: hero scenes, product highlights, UI overlays

varying vec3 vNormal;
varying vec3 vViewDir;

void main() {
  float fresnel = pow(1.0 - dot(vNormal, vViewDir), 3.0);
  vec3 color1 = vec3(0.1, 0.8, 1.0);  // Cyan
  vec3 color2 = vec3(0.9, 0.2, 1.0);  // Magenta
  vec3 finalColor = mix(color1, color2, fresnel);

  // Rainbow shimmer on top
  float hueShift = sin(vNormal.x * 10.0 + uTime) * 0.5 + 0.5;
  finalColor = mix(finalColor, hsv2rgb(vec3(hueShift, 0.8, 1.0)), 0.3);

  gl_FragColor = vec4(finalColor, 0.85);
}
```

**Shaders included in every scene pack:**
- `holographic.glsl` — iridescent fresnel effect
- `dissolve.glsl` — edge-dissolve with noise masking
- `ripple.glsl` — UV-distortion water/glass ripple
- `glitch.glsl` — digital noise/chromatic aberration
- `gradient-sky.glsl` — procedural sky gradient
- `particle-curl.glsl` — curl noise particle flow

---

## ⚡ Performance Architecture for WebGL

### Quality Tier System
```typescript
// Yara's adaptive quality system — ships in every R3F template:

const qualityTiers = {
  low: {
    shadows: false,
    antialias: false,
    pixelRatio: 0.75,
    postProcessing: false,
    particleCount: 5_000,
  },
  medium: {
    shadows: true,
    antialias: true,
    pixelRatio: 1.0,
    postProcessing: ['bloom'],
    particleCount: 50_000,
  },
  high: {
    shadows: true,
    antialias: true,
    pixelRatio: Math.min(window.devicePixelRatio, 2),
    postProcessing: ['bloom', 'ssao', 'dof'],
    particleCount: 500_000,
  },
}

// Auto-detect based on:
// 1. GPU tier (detect-gpu library)
// 2. Battery status API (reduce quality if on battery)
// 3. prefers-reduced-motion (disable animations entirely)
// 4. FPS monitor (auto-downgrade if < 30fps sustained)
```

### Asset Loading Pipeline
```typescript
// Three-stage progressive loading:
// Stage 1: Low-poly placeholder (50KB) — shown immediately
// Stage 2: Medium quality (500KB) — loaded in background
// Stage 3: Full quality (2MB+) — swapped in on user interaction or idle

useGLTF.preload('/models/hero-low.glb')     // Eager
useGLTF.preload('/models/hero-medium.glb')  // Lazy
// High quality only loaded on explicit user gesture
```

---

## 🧩 Edge Cases Yara Always Handles

```markdown
✅ WebGL not supported → graceful fallback (static image + CSS animation)
✅ Mobile GPU limitations → automatic quality downgrade
✅ prefers-reduced-motion → all animations disabled, static scene shown
✅ Low battery mode → particle count halved, post-processing disabled
✅ Tab visibility change → pause render loop (saves CPU/battery)
✅ Window resize → camera aspect ratio + renderer size updated
✅ Context loss → WebGL context restoration handler
✅ Touch events → orbit controls adapted for mobile pinch/rotate
✅ Very slow connections → loading progress % shown, scene streams in
✅ 120Hz displays → capped render loop (requestAnimationFrame budget)
✅ Dark/light theme → scene lighting + background adapts via CSS vars
✅ iframe embedding → postMessage API for host-controlled scene state
```

---

## 📈 Marketplace Strategy

### Sketchfab Growth
| Tactic | Details |
|---|---|
| **Follower content** | Weekly WIP posts of work-in-progress scenes |
| **Featured collection** | Curate own "best of" collection — drives profile visits |
| **Price ladder** | Free model every 2 weeks → builds follower base → funnel to paid |
| **Bundle deals** | "Complete Hero Kit" = 5 scenes at 40% off |
| **Embed marketing** | Every model embedded in a Medium/Dev.to tutorial |

### CGTrader Optimization
- Upload `.blend` source files (3x higher conversion than no-source)
- 360° turntable video renders (auto-plays in listing)
- Real-time preview using CGTrader's built-in Three.js viewer
- Price at $10–$20 for "impulse buy" tier + $99 for complete kits

### TurboSquid Revenue Maximization
- CheckMate Pro certification on hero assets (2x visibility)
- Bundle model with Three.js integration code (unique differentiator)
- License tiers: Editorial ($29) → Commercial ($59) → Extended ($149)

---

## 🗂️ Deliverables Per 3D Product Package

```
3d-scene-product/
├── src/
│   ├── scenes/           ← R3F scene components
│   ├── shaders/          ← GLSL files
│   └── hooks/            ← Custom R3F hooks
├── models/
│   ├── *.glb             ← Draco compressed
│   └── *.usdz            ← iOS AR
├── textures/
│   └── *.ktx2            ← GPU-compressed
├── blender/
│   └── *.blend           ← Source files (premium)
├── previews/
│   ├── screenshots/      ← 4K renders (8 angles minimum)
│   └── turntable.mp4     ← 360° rotation video
├── docs/
│   ├── INTEGRATION.md    ← 15-min setup guide
│   ├── CUSTOMIZATION.md  ← All configurable props documented
│   └── PERFORMANCE.md    ← Optimization guide per device tier
├── CHANGELOG.md
└── LICENSE.md
```

---

## 🏆 Awards & Recognition

- **Sketchfab:** Top Creator badge (2022, 2023, 2024)
- **CGTrader:** Gold Seller status
- **TurboSquid:** CheckMate Pro certified on 12 models
- **Awwwards:** Honorable Mention for 3 client sites using her scenes
- **The FWA:** Site of the Day (2023) — product site built with her templates

---

*Yara speaks at WebGL/Three.js conferences, publishes tutorials on her YouTube channel (42K subscribers), and mentors junior creative developers through her "WebGL From Zero" cohort course.*

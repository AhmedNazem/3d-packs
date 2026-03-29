# 🎨 GEMINI.md — Animated 3D Icons Pack Standards

This document defines the **STRICT** mandatory architecture for this repository. All contributors and AI agents must adhere to these patterns to ensure a professional, production-ready commercial asset.

---

## 🏗️ Folder Structure

- `/src/components/icons/` — One file per complete icon (the "orchestrator").
- `/src/components/objects/` — Shared 3D components like `<BasePlatform />`.
- `/src/shaders/` — Dedicated files for custom GLSL materials.
- `/src/lib/` — Mathematical models and topology generation logic.
- `/src/types/` — Typed interfaces for props and uniforms.

---

## 🧩 Modularity Rules

there will not be a file have more than 170 line of code(VERY IMPORTANT)

1.  **Mandatory Base Reusability**: All icons **MUST** use the `<BasePlatform />` component from `@/components/objects/BasePlatform` for their pedestal and rings. Do not redefine pedestals inside icon files.
2.  **Logic Separation**: Any complex 3D math, point generation, or topology generation must be moved to `src/lib/`. The icon component should remain a clean renderer.
3.  **Shader Cleanliness**: Shader strings and materials must be defined in `src/shaders/` as modular exports.
4.  **Floating State**: Every icon must have a primary `<group ref={groupRef}>` that implements a gentle floating and rotating animation in `useFrame`.

---

## ⚡ React & Performance Standards

1.  **Ref over Memo**: For mutable Three.js objects (like `tempObject` or `Group`), use `useRef` to satisfy the React 19 Compiler.
2.  **Cleanup**: Always dispose of geometry and materials if they are created dynamically (though memoized standard ones are preferred).
3.  **Prop Defaults**: All icons must strictly follow the `IconProps` interface with standardized defaults for `primaryColor`, `accentColor`, `scale`, and `animationIntensity`.
4.  **Uniform Safety**: Never mutate memoized variables directly—always update uniforms via `ref.current.material.uniforms`.

---

## 🎨 Asset Optimization

- **Geometry**: Prefer `BufferGeometry` for custom meshes and `InstancedMesh` for repeated nodes (like neural networks or particles).
- **Lighting**: Maintain `toneMapped: false` for all emissive materials to ensure consistent Bloom post-processing.
- **Materials**: Prefer `MeshStandardMaterial` for reliability; use `MeshPhysicalMaterial` sparingly for complex transparencies.

---

**NEVER IGNORE THESE RULES.** These patterns are essential for maintaining the commercial value and technical integrity of the 3D icon pack.

# 🎨 Design System & Visual Guidelines

To maintain the premium, consistent look of the **AI SaaS 3D Icons Pack**, all assets follow a strict visual system. This document outlines the camera, lighting, and material configurations used across the project.

## 📸 Camera Configuration

The icons are presented from a **3/4 Isometric Perspective** to emphasize depth while maintaining UI readability.

- **Type**: Perspective Camera
- **FOV**: 45°
- **Default Position**: `[5, 4, 6]`
- **Clipping**: Near `0.1`, Far `100`
- **Controls**: `OrbitControls` enabled with `autoRotate` set to `0.5` speed (disabled if reduced motion is preferred).

## 💡 Lighting Model

The "Studio Soft" lighting setup consists of three main components:

| Light Type | Role | Position | Color |
|---|---|---|---|
| **Ambient Light** | Base illumination | N/A | Variable intensity |
| **Directional (Key)** | Main form definition | `[5, 8, 5]` | `#fff1e6` (Warm White) |
| **Directional (Rim)** | Separation from background | `[-5, 4, -5]` | `#e0fbfc` (Cool Blue) |
| **Environment** | Reflections & GI | Studio Preset | Managed by HDRI |

## 🧪 Material System

Most icons use a **Glossy Plastic** material model, implemented via `MeshStandardMaterial`.

- **Roughness**: `0.1` to `0.3` (for that polished plastic look)
- **Metalness**: `0.0` (non-metallic)
- **Colors**: Regulated by `primaryColor` and `accentColor` props.
- **Glowing Elements**: Emissive intensities are boosted by the **Bloom** post-processing pass.

## ✨ Post-Processing

When the user's GPU allows (Quality Tier > Low), the following effects are applied:

- **Bloom**:
    - Intensity: Dynamic (Props-based)
    - Threshold: `0.8`
    - Mipmap Blur: Enabled
- **Contact Shadows**:
    - Opacity: `0.65`
    - Blur: `2.5`
- **Floating Animation**: Icons use the `<Float />` component for a subtle, premium "breathing" effect.

## 📏 Visual Rules

1. **Rounded Edges**: Sharp 90-degree angles are strictly avoided. All boxes use `RoundedBox` with a radius of at least `0.05`.
2. **Centered Composition**: The geometric center of the icon must align with `[0, 0, 0]`.
3. **Consistent Scale**: All icons should fit within a virtual `2x2x2` unit cube.

---

> [!TIP]
> When creating new icons, always wrap them in the `<Float />` component to ensure they match the established motion language of the pack.

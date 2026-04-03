# 🚀 Getting Started

This guide will walk you through setting up the **AI SaaS 3D Icons Pack** project for local development and integrating the icons into your own applications.

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** (v18.0.0 or higher)
- **npm** or **yarn**
- A modern browser with **WebGL 2.0** support (Chrome, Firefox, Edge, or Safari)

## 🛠️ Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/your-repo/animated-3d-icons-pack.git
   cd animated-3d-icons-pack
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

The application should now be running at `http://localhost:5173`.

## 💻 Development Workflow

### Running the Showcase
The main entry point for previewing icons is `src/scenes/ShowcaseScene.tsx`. You can modify the `selectedIconId` state in `App.tsx` to switch between different assets in the "Web Vault."

### Creating New Icons
To add a new icon to the pack, follow these steps:

1. **Create a new file** in `src/components/icons/` (e.g., `Icon31_NewAsset.tsx`).
2. **Implement the `IconProps` interface**.
3. **Build the geometry** using R3F primitives (`<mesh>`, `<RoundedBox>`, etc.).
4. **Export the component** and add it to the `src/components/icons/index.ts` barrel file.
5. **Register the icon** in the `ShowcaseScene.tsx` switch statement to preview it.

## 🏗️ Building for Production

To create an optimized production build:

```bash
npm run build
```

The output will be generated in the `dist/` directory, ready to be deployed to any static hosting provider (Vercel, Netlify, Cloudflare Pages).

## 🧩 Integration Guide

To use these icons in an external project:

1. **Copy the `src/components/icons` folder** to your new project.
2. **Install the required peer dependencies**:
   ```bash
   npm install three @types/three @react-three/fiber @react-three/drei gsap
   ```
3. **Import and render** as documented in the [API Reference](./api-reference.md).

---

> [!IMPORTANT]
> **Performance Tip**: When integrating multiple icons on a single page, consider using `Preload` from `@react-three/drei` to ensure all assets are ready before the canvas renders.

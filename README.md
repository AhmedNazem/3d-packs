# 🚀 AI SaaS Animated 3D Icons Pack

Welcome to the **AI SaaS 3D Icons Pack** – a premium collection of 30 modern, animated 3D icons designed specifically for AI tools, SaaS platforms, and modern dashboards. 

This pack isn't just a collection of static images; it's a complete **Interactive 3D Vault** built with React Three Fiber (R3F) and Three.js. You can drop these scalable, animatable, and highly customizable 3D models directly into your web applications, or use the pre-rendered transparent PNGs and Blender source files for traditional design workflows.

---

## ✨ Key Features

- **30 High-Quality 3D Icons**: Covers 4 essential categories (AI/Core, SaaS/Dashboard, Security, and Data/Business).
- **React Three Fiber Ready**: Fully modular `.tsx` components optimized for immediate drop-in to React/Vite/Next.js projects.
- **Dynamic Theming**: Easily customize colors, scaling, and animation intensity via simple React props (e.g., `primaryColor`, `accentColor`, `wobbleIntensity`).
- **Smooth Animations**: Built-in, high-performance floating, rotating, and pulsing animations.
- **Interactive Web Vault Showcase**: A beautiful glassmorphism-style dashboard to preview and interact with all 30 icons in real-time.
- **Source Files Included**: Get full access to the original `.blend` files and transparent PNG renders for traditional UI/UX design.
- **Optimized for Web**: Built with performance in mind using Draco-compressed models, dynamic scaling, and efficient memory management.

---

## 📦 What's Inside?

### The 30 Icons
1. **🤖 AI / Core:** AI Chatbot Assistant, Robot Head, Neural Network, AI CPU, AI Chip, ML Flow, Data Sync, Automation Gear, Voice Assistant, AI Cloud.
2. **💻 SaaS / Dashboard:** Analytics Dashboard, User Profile, Notification Bell, Sliders Control, Widget Card, Calendar, Email Inbox, Team Collaboration, Task Checklist, File Upload.
3. **🔐 Security:** Secure Shield, Lock System, Password Key, Firewall, Encrypted Folder.
4. **📊 Data / Business:** Bar Chart, Pie Chart, Growth Arrow, Database, Server Node.

### 🗂️ Project Structure Walkthrough

For developers integrating the icons into their codebase, here's where to find everything:

- `/src/components/icons/` - **The Core Assets:** Contains the 30 standardized R3F React components. This is where you grab the `.tsx` files for your project.
- `/src/components/objects/` - **Modular Geometry:** Sub-components and procedural geometry used to construct the icons.
- `/src/components/ui/` - **Showcase UI:** The glassmorphism overlay and theme control panel used in the demo vault.
- `/public/models/` - **3D Models:** The raw, optimized `.glb` (GLTF) files used by the application.
- `/docs/` - **Documentation:** Detailed guides for integration, customization, and performance tuning. 

*Note: Pre-rendered transparent PNGs and `.blend` files are included in the downloadable bundle separate from the source code.*

---

## 🚀 Getting Started (Developers)

If you want to run the Interactive Web Vault locally or start building with the library:

1. **Install dependencies:**
   ```bash
   pnpm install
   # or npm install / yarn install
   ```

2. **Run the development server:**
   ```bash
   pnpm run dev
   # or npm run dev / yarn dev
   ```

3. **Open the vaulted showcase:**
   Navigate to `http://localhost:5173` in your browser to explore the interactive 3D vault and test out different color themes.

---

## 👩‍💻 How to Use an Icon in Your React App

It's as simple as importing the component and dropping it inside a `<Canvas>` from `@react-three/fiber`.

```tsx
import { Canvas } from '@react-three/fiber';
import { Environment, Float } from '@react-three/drei';
import Icon30_APIIntegration from './components/icons/Icon30_APIIntegration';

function App() {
  return (
    <div style={{ width: '100vw', height: '100vh' }}>
      <Canvas camera={{ position: [0, 0, 5], fov: 45 }}>
        {/* Environment lighting is required for the glossy plastic look! */}
        <Environment preset="city" />
        
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
           <Icon30_APIIntegration 
             primaryColor="#3b82f6"   // Blue
             accentColor="#ec4899"    // Pink
             wobbleIntensity={1.5}
           />
        </Float>
      </Canvas>
    </div>
  );
}
```

### Universal Props
Every icon in the pack shares a consistent API for effortless customization:
- `primaryColor` (string): Changes the main body color.
- `accentColor` (string): Changes the secondary/glow features.
- `animationIntensity` (number): Scales the speed/range of built-in continuous animations.
- `scale` (number): Adjusts the base size of the icon.

---

## 🎨 For UI/UX Designers

Not a developer? No problem.
1. Open the `/renders/` folder (if provided in your zip) to access high-res, transparent PNGs of every icon in multiple color variants, perfect for Figma, Sketch, or Webflow.
2. Need a different angle or lighting setup? Open the included `.blend` source files in Blender 4.x. The lighting, camera, and soft glossy materials are already precisely dialed in. Simply tweak what you need and hit render!

---

## 📄 License & Usage

Please refer to the enclosed License documentation for details on commercial use, redistribution, and attribution. Ensure you are abiding by the license tier you purchased.

--- 

*Enjoy building beautiful, modern digital experiences with the AI SaaS 3D Icons Pack!*

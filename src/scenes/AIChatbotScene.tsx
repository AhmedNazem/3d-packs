import { Suspense, useState, useEffect } from "react";
import { Canvas } from "@react-three/fiber";
import {
  PerformanceMonitor,
  Environment,
  OrbitControls,
  ContactShadows,
  Float,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useQualityTier } from "../hooks/useQualityTier";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface HeroSceneProps {
  modelUrl?: string; // We will use this when your .glb is ready!
  environmentPreset?:
    | "city"
    | "sunset"
    | "dawn"
    | "night"
    | "warehouse"
    | "studio";
  autoRotate?: boolean;
  enableBloom?: boolean;
  onLoadProgress?: (progress: number) => void;
  onLoadComplete?: () => void;
}

export function AIChatbotScene({
  environmentPreset = "studio",
  autoRotate = true,
  enableBloom = true,
}: HeroSceneProps) {
  const initialQuality = useQualityTier();
  const [quality, setQuality] = useState(initialQuality);
  const reduced = useReducedMotion();

  useEffect(() => {
    setQuality(initialQuality);
  }, [initialQuality]);

  return (
    <Canvas
      gl={{
        antialias: quality !== "low",
        powerPreference: "high-performance",
        alpha: true,
      }}
      dpr={quality === "low" ? 0.75 : [1, 2]}
      camera={{ fov: 45, near: 0.1, far: 100, position: [0, 2, 6] }}
      frameloop={reduced ? "demand" : "always"}
    >
      <Suspense fallback={null}>
        <Float
          speed={reduced ? 0 : 2}
          rotationIntensity={0.2}
          floatIntensity={0.5}
        >
          {/* 🚨 TEMPORARY BASE PENDING YOUR FINAL .GLB 🚨 */}
          {/* Once you export your model to /models/ai-chatbot.glb, we will swap this out for a useGLTF load! */}
          <group position={[0, -0.5, 0]}>
            <mesh castShadow receiveShadow>
              <boxGeometry args={[1.5, 1.2, 1]} />
              <meshStandardMaterial
                color="#0055ff"
                roughness={0.15}
                metalness={0.1}
              />
            </mesh>
            <mesh position={[0, 0, 0.51]}>
              <planeGeometry args={[0.8, 0.4]} />
              <meshBasicMaterial color="#ffffff" />
            </mesh>
          </group>
        </Float>

        <ContactShadows
          position={[0, -1.8, 0]}
          opacity={0.6}
          scale={10}
          blur={2.5}
          far={4}
          color="#000000"
        />
        <Environment preset={environmentPreset} environmentIntensity={0.8} />

        {/* Soft Studio Lighting based on our constraints */}
        <ambientLight intensity={0.4} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={1.5}
          color="#fff1e6"
          castShadow
        />
        <directionalLight
          position={[-5, 4, -5]}
          intensity={0.5}
          color="#e0fbfc"
        />

        {enableBloom && quality !== "low" && (
          <EffectComposer>
            <Bloom luminanceThreshold={0.8} mipmapBlur intensity={1.5} />
          </EffectComposer>
        )}
      </Suspense>

      <OrbitControls
        autoRotate={autoRotate && !reduced}
        autoRotateSpeed={0.5}
        enableZoom={false}
        enablePan={false}
        minPolarAngle={Math.PI / 3}
        maxPolarAngle={Math.PI / 2.2}
      />

      <PerformanceMonitor onDecline={() => setQuality("low")} />
    </Canvas>
  );
}

export default AIChatbotScene;

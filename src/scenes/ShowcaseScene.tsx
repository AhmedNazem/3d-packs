import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import {
  PerformanceMonitor,
  Environment,
  OrbitControls,
  ContactShadows,
  Float,
  RoundedBox,
} from "@react-three/drei";
import { EffectComposer, Bloom } from "@react-three/postprocessing";
import { useQualityTier } from "../hooks/useQualityTier";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { useTheme } from "../contexts/ThemeContext";
import { Icon01_AIChatbot } from "../components/icons/Icon01_AIChatbot";
import { Icon02_RobotHead } from "../components/icons/Icon02_RobotHead";
import { Icon03_NeuralNetwork } from "../components/icons/Icon03_NeuralNetwork";
import { Icon04_AIBrainCPU } from "../components/icons/Icon04_AIBrainCPU";
import { Icon05_AIChip } from "../components/icons/Icon05_AIChip";
import { Icon06_MachineLearning } from "../components/icons/Icon06_MachineLearning";
import { Icon07_SyncData } from "../components/icons/Icon07_SyncData";
import { Icon08_AutomationGear } from "../components/icons/Icon08_AutomationGear";
import { Icon09_VoiceAssistant } from "../components/icons/Icon09_VoiceAssistant";
import { Icon10_AICloudModel } from "../components/icons/Icon10_AICloudModel";
import { Icon11_AnalyticsDashboard } from "../components/icons/Icon11_AnalyticsDashboard";
import { Icon12_UserProfile } from "../components/icons/Icon12_UserProfile";
import { Icon13_NotificationBell } from "../components/icons/Icon13_NotificationBell";
import { Icon14_SlidersControl } from "../components/icons/Icon14_SlidersControl";
import { Icon15_WidgetCard } from "../components/icons/Icon15_WidgetCard";
import { Icon16_Calendar } from "../components/icons/Icon16_Calendar";
import { Icon17_EmailInbox } from "../components/icons/Icon17_EmailInbox";
import {
  Icon18_TeamCollaboration,
  Icon19_TaskChecklist,
  Icon20_FileUpload,
  Icon21_SecureShield,
  Icon22_LockSystem,
  Icon23_PasswordKey,
  Icon24_Firewall,
  Icon25_EncryptedFolder,
  Icon26_BarChart,
  Icon27_PieChart,
  Icon28_GrowthArrow,
  Icon29_Database,
  Icon30_ServerNode,
} from "../components/icons";

interface ShowcaseProps {
  selectedIconId: string;
}

export function ShowcaseScene({ selectedIconId }: ShowcaseProps) {
  const initialQuality = useQualityTier();
  const [quality, setQuality] = useState(initialQuality);
  const reduced = useReducedMotion();
  const { theme } = useTheme();

  const iconProps = {
    primaryColor: theme.primaryColor,
    accentColor: theme.accentColor,
    color3: theme.color3,
    color4: theme.color4,
    animationIntensity: theme.animationIntensity,
  };

  // Dynamic routing based on the selected inventory item
  const renderIcon = () => {
    switch (selectedIconId) {
      case "chatbot":
        return <Icon01_AIChatbot {...iconProps} />;
      case "robot-head":
        return <Icon02_RobotHead {...iconProps} />;
      case "neural-net":
        return <Icon03_NeuralNetwork {...iconProps} />;
      case "ai-brain":
        return <Icon04_AIBrainCPU {...iconProps} />;
      case "ai-chip":
        return <Icon05_AIChip {...iconProps} />;
      case "ml-flow":
        return <Icon06_MachineLearning {...iconProps} />;
      case "sync-data":
        return <Icon07_SyncData {...iconProps} />;
      case "automation-gear":
        return <Icon08_AutomationGear {...iconProps} />;
      case "voice-assistant":
        return <Icon09_VoiceAssistant {...iconProps} />;
      case "ai-cloud":
        return <Icon10_AICloudModel {...iconProps} />;
      case "analytics":
        return <Icon11_AnalyticsDashboard {...iconProps} />;
      case "user-profile":
        return <Icon12_UserProfile {...iconProps} />;
      case "notification-bell":
        return <Icon13_NotificationBell {...iconProps} />;
      case "sliders-control":
        return <Icon14_SlidersControl {...iconProps} />;
      case "widget-card":
        return <Icon15_WidgetCard {...iconProps} />;
      case "calendar":
        return <Icon16_Calendar {...iconProps} />;
      case "email-inbox":
        return <Icon17_EmailInbox {...iconProps} />;
      case "team-collaboration":
        return <Icon18_TeamCollaboration {...iconProps} />;
      case "task-checklist":
        return <Icon19_TaskChecklist {...iconProps} />;
      case "file-upload":
        return <Icon20_FileUpload {...iconProps} />;
      case "secure-shield":
        return <Icon21_SecureShield {...iconProps} />;
      case "lock-system":
        return <Icon22_LockSystem {...iconProps} />;
      case "password-key":
        return <Icon23_PasswordKey {...iconProps} />;
      case "firewall":
        return <Icon24_Firewall {...iconProps} />;
      case "encrypted-folder":
        return <Icon25_EncryptedFolder {...iconProps} />;
      case "bar-chart":
        return <Icon26_BarChart {...iconProps} />;
      case "pie-chart":
        return <Icon27_PieChart {...iconProps} />;
      case "growth-arrow":
        return <Icon28_GrowthArrow {...iconProps} />;
      case "database":
        return <Icon29_Database {...iconProps} />;
      case "server-node":
        return <Icon30_ServerNode {...iconProps} />;
      default:
        return (
          // Low Poly Placeholder for Unfinished Icons
          <group position={[0, -0.2, 0]}>
            <RoundedBox
              args={[1.5, 1.5, 1.5]}
              radius={0.2}
              smoothness={4}
              castShadow
              receiveShadow
            >
              <meshStandardMaterial color="#1e293b" wireframe />
            </RoundedBox>
          </group>
        );
    }
  };

  return (
    <Canvas
      gl={{
        antialias: quality !== "low",
        powerPreference: "high-performance",
        alpha: true,
      }}
      dpr={quality === "low" ? 0.75 : [1, 2]}
      camera={{ fov: 45, near: 0.1, far: 100, position: [5, 4, 6] }} // 3/4 Isometric Perspective locked
      frameloop={reduced ? "demand" : "always"}
    >
      <Suspense fallback={null}>
        <Float
          speed={reduced ? 0 : 2}
          rotationIntensity={0.15}
          floatIntensity={0.6}
        >
          {renderIcon()}
        </Float>

        <ContactShadows
          position={[0, -1.8, 0]}
          opacity={0.65}
          scale={12}
          blur={2.5}
          far={4}
          color="#000000"
        />
        <Environment preset="studio" environmentIntensity={theme.environmentIntensity} />

        <ambientLight intensity={theme.ambientIntensity} />
        <directionalLight
          position={[5, 8, 5]}
          intensity={theme.mainLightIntensity}
          color="#fff1e6"
          castShadow
        />
        <directionalLight
          position={[-5, 4, -5]}
          intensity={theme.rimLightIntensity}
          color="#e0fbfc"
        />

        {quality !== "low" && (
          <EffectComposer>
            <Bloom luminanceThreshold={0.8} mipmapBlur intensity={theme.bloomIntensity} />
          </EffectComposer>
        )}
      </Suspense>

      <OrbitControls
        autoRotate={!reduced}
        autoRotateSpeed={0.5}
        enableZoom={true}
        enablePan={false}
        maxPolarAngle={Math.PI / 1.8}
      />
      <PerformanceMonitor onDecline={() => setQuality("low")} />
    </Canvas>
  );
}

export default ShowcaseScene;

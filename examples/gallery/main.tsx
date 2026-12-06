import { createRoot } from 'react-dom/client'
import { Canvas } from '@react-three/fiber'
import { AIChatbotIcon, BarChartIcon, LockSystemIcon, RobotHeadIcon } from 'r3f-3d-icons'

const icons = [AIChatbotIcon, RobotHeadIcon, LockSystemIcon, BarChartIcon]

function App() {
  return (
    <Canvas camera={{ position: [0, 2, 11], fov: 45 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[5, 8, 5]} intensity={2} />
      {icons.map((Icon, i) => (
        <group key={i} position={[(i - (icons.length - 1) / 2) * 3.4, 0, 0]}>
          <Icon primaryColor="#0ea5e9" accentColor="#d946ef" />
        </group>
      ))}
    </Canvas>
  )
}

createRoot(document.getElementById('root')!).render(<App />)

import { createRoot } from 'react-dom/client'
import { Canvas } from '@react-three/fiber'
import { DatabaseIcon } from 'r3f-3d-icons'

function App() {
  return (
    <Canvas camera={{ position: [3, 2, 5], fov: 45 }}>
      <ambientLight intensity={1} />
      <directionalLight position={[5, 8, 5]} intensity={2} />
      <DatabaseIcon primaryColor="#3b82f6" accentColor="#10b981" />
    </Canvas>
  )
}

createRoot(document.getElementById('root')!).render(<App />)

import { useState } from 'react'
import { ShowcaseScene } from './scenes/ShowcaseScene'
import { InventorySidebar } from './components/ui/InventorySidebar'
import { ThemePanel } from './components/ui/ThemePanel'
import { ThemeProvider } from './contexts/ThemeContext'

function AppInner() {
  const [selectedIconId, setSelectedIconId] = useState('chatbot');

  return (
    <div style={{
      width: '100vw', height: '100dvh',
      background: '#020617', position: 'relative', overflow: 'hidden',
    }}>

      {/* 3D Canvas — always full screen on every device */}
      <div style={{
        position: 'absolute', inset: 0,
      }}>
        <ShowcaseScene selectedIconId={selectedIconId} />
      </div>

      {/* HTML Overlay UI — responsive sidebar/drawer */}
      <InventorySidebar selectedId={selectedIconId} onSelect={setSelectedIconId} />

      {/* Theme & appearance panel */}
      <ThemePanel selectedIconId={selectedIconId} />

    </div>
  )
}

function App() {
  return (
    <ThemeProvider>
      <AppInner />
    </ThemeProvider>
  )
}

export default App

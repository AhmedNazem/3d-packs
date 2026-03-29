import { useState } from 'react'
import { ShowcaseScene } from './scenes/ShowcaseScene'
import { InventorySidebar } from './components/ui/InventorySidebar'

function App() {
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

    </div>
  )
}

export default App

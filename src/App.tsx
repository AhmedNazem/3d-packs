import React, { useState } from 'react'
import { ShowcaseScene } from './scenes/ShowcaseScene'
import { InventorySidebar } from './components/ui/InventorySidebar'

function App() {
  const [selectedIconId, setSelectedIconId] = useState('chatbot');

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#020617', display: 'flex', overflow: 'hidden' }}>
      
      {/* HTML Overlay UI */}
      <InventorySidebar selectedId={selectedIconId} onSelect={setSelectedIconId} />
      
      {/* 3D Canvas Background */}
      <div style={{ width: '100vw', height: '100vh', position: 'absolute', top: 0, left: 0 }}>
        <ShowcaseScene selectedIconId={selectedIconId} />
      </div>

    </div>
  )
}

export default App

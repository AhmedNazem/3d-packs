import React from 'react';
import { ICON_REGISTRY, type IconCategory } from '../../lib/iconRegistry';

interface SidebarProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

export function InventorySidebar({ selectedId, onSelect }: SidebarProps) {
  const categories: IconCategory[] = ['AI / Core', 'SaaS / Dashboard', 'Security', 'Data / Business'];

  return (
    <div style={{
      position: 'absolute', top: 0, left: 0, width: '300px', height: '100vh',
      background: 'rgba(15, 23, 42, 0.45)', backdropFilter: 'blur(24px)',
      borderRight: '1px solid rgba(255, 255, 255, 0.05)',
      padding: '2.5rem 1.5rem', color: '#f8fafc', overflowY: 'auto',
      zIndex: 100, display: 'flex', flexDirection: 'column', gap: '2rem',
      fontFamily: 'Inter, system-ui, sans-serif'
    }}>
      <div>
        <h1 style={{ fontSize: '1.2rem', fontWeight: 800, margin: '0 0 0.25rem 0', letterSpacing: '-0.025em', color: '#38bdf8' }}>
            AI SaaS Vault
        </h1>
        <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0, fontWeight: 500 }}>30 Premium 3D Icons</p>
      </div>

      {categories.map(category => {
        const icons = ICON_REGISTRY.filter(i => i.category === category);
        if (icons.length === 0) return null;

        return (
          <div key={category}>
            <h3 style={{ fontSize: '0.7rem', textTransform: 'uppercase', letterSpacing: '0.15em', color: '#64748b', marginBottom: '1rem', fontWeight: 700 }}>
              {category}
            </h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.4rem' }}>
              {icons.map(icon => {
                const isActive = selectedId === icon.id;
                return (
                  <button
                    key={icon.id}
                    onClick={() => onSelect(icon.id)}
                    style={{
                      textAlign: 'left', padding: '0.75rem 1rem',
                      background: isActive ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                      border: `1px solid ${isActive ? 'rgba(56, 189, 248, 0.3)' : 'transparent'}`,
                      borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                      color: isActive ? '#38bdf8' : '#cbd5e1',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center'
                    }}
                    onMouseEnter={(e) => {
                        if (!isActive) e.currentTarget.style.background = 'rgba(255, 255, 255, 0.05)';
                    }}
                    onMouseLeave={(e) => {
                        if (!isActive) e.currentTarget.style.background = 'transparent';
                    }}
                  >
                    <span style={{ fontSize: '0.85rem', fontWeight: isActive ? 600 : 400 }}>{icon.name}</span>
                    {!icon.isCompleted && (
                        <span style={{ fontSize: '0.6rem', fontWeight: 700, background: '#1e293b', color: '#64748b', padding: '3px 6px', borderRadius: '4px' }}>
                            WIP
                        </span>
                    )}
                  </button>
                )
              })}
            </div>
          </div>
        )
      })}
    </div>
  )
}

import { useState, useEffect } from 'react';
import { ICON_REGISTRY, type IconCategory } from '../../lib/iconRegistry';

interface SidebarProps {
  selectedId: string;
  onSelect: (id: string) => void;
}

function useIsMobile(breakpoint = 768) {
  const [isMobile, setIsMobile] = useState(
    typeof window !== 'undefined' ? window.innerWidth <= breakpoint : false
  );

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth <= breakpoint);
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [breakpoint]);

  return isMobile;
}

export function InventorySidebar({ selectedId, onSelect }: SidebarProps) {
  const categories: IconCategory[] = ['AI / Core', 'SaaS / Dashboard', 'Security', 'Data / Business'];
  const isMobile = useIsMobile();
  const [isOpen, setIsOpen] = useState(false);

  // Close drawer after selecting on mobile
  const handleSelect = (id: string) => {
    onSelect(id);
    if (isMobile) setIsOpen(false);
  };

  const selectedIcon = ICON_REGISTRY.find(i => i.id === selectedId);
  const completedCount = ICON_REGISTRY.filter(i => i.isCompleted).length;

  // ── Mobile Bottom Drawer ──
  if (isMobile) {
    return (
      <>
        {/* Floating info bar + toggle button */}
        <div style={{
          position: 'fixed', bottom: 0, left: 0, right: 0, zIndex: 200,
          display: 'flex', flexDirection: 'column',
        }}>
          {/* Toggle Bar */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            style={{
              width: '100%', padding: '14px 20px',
              background: 'rgba(15, 23, 42, 0.85)', backdropFilter: 'blur(20px)',
              border: 'none', borderTop: '1px solid rgba(255, 255, 255, 0.08)',
              color: '#f8fafc', cursor: 'pointer',
              display: 'flex', justifyContent: 'space-between', alignItems: 'center',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
              <span style={{ fontSize: '0.85rem', fontWeight: 600, color: '#38bdf8' }}>
                {selectedIcon?.name ?? 'Select Icon'}
              </span>
              <span style={{
                fontSize: '0.6rem', fontWeight: 700, background: '#1e293b',
                color: '#64748b', padding: '3px 8px', borderRadius: '4px',
              }}>
                {completedCount}/30
              </span>
            </div>
            <span style={{
              fontSize: '1.2rem', transition: 'transform 0.3s',
              transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
            }}>
              ▲
            </span>
          </button>

          {/* Drawer Panel */}
          <div style={{
            maxHeight: isOpen ? '55vh' : '0px',
            overflow: 'hidden',
            transition: 'max-height 0.35s cubic-bezier(0.4, 0, 0.2, 1)',
            background: 'rgba(15, 23, 42, 0.92)', backdropFilter: 'blur(24px)',
            borderTop: isOpen ? '1px solid rgba(255, 255, 255, 0.05)' : 'none',
          }}>
            <div style={{
              padding: '1.25rem 1.25rem 2rem', overflowY: 'auto', maxHeight: '52vh',
              fontFamily: 'Inter, system-ui, sans-serif',
            }}>
              {/* Category horizontal scroll tabs */}
              <div style={{
                display: 'flex', gap: '8px', overflowX: 'auto', marginBottom: '1rem',
                paddingBottom: '8px', scrollbarWidth: 'none',
              }}>
                {categories.map(cat => {
                  const count = ICON_REGISTRY.filter(i => i.category === cat).length;
                  return (
                    <span key={cat} style={{
                      fontSize: '0.65rem', fontWeight: 700, textTransform: 'uppercase',
                      letterSpacing: '0.08em', color: '#94a3b8', whiteSpace: 'nowrap',
                      background: 'rgba(255,255,255,0.05)', padding: '6px 12px',
                      borderRadius: '6px', flexShrink: 0,
                    }}>
                      {cat} ({count})
                    </span>
                  );
                })}
              </div>

              {/* Icon Grid */}
              <div style={{
                display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)',
                gap: '8px',
              }}>
                {ICON_REGISTRY.map(icon => {
                  const isActive = selectedId === icon.id;
                  return (
                    <button
                      key={icon.id}
                      onClick={() => handleSelect(icon.id)}
                      style={{
                        textAlign: 'left', padding: '10px 12px',
                        background: isActive ? 'rgba(56, 189, 248, 0.15)' : 'rgba(255,255,255,0.03)',
                        border: `1px solid ${isActive ? 'rgba(56, 189, 248, 0.3)' : 'rgba(255,255,255,0.05)'}`,
                        borderRadius: '8px', cursor: 'pointer',
                        color: isActive ? '#38bdf8' : '#cbd5e1',
                        fontFamily: 'Inter, system-ui, sans-serif',
                        fontSize: '0.75rem', fontWeight: isActive ? 600 : 400,
                        display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                        transition: 'all 0.2s',
                      }}
                    >
                      <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                        {icon.name}
                      </span>
                      {!icon.isCompleted && (
                        <span style={{
                          fontSize: '0.5rem', fontWeight: 700, background: '#1e293b',
                          color: '#64748b', padding: '2px 5px', borderRadius: '3px',
                          flexShrink: 0, marginLeft: '4px',
                        }}>
                          WIP
                        </span>
                      )}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Backdrop overlay */}
        {isOpen && (
          <div
            onClick={() => setIsOpen(false)}
            style={{
              position: 'fixed', inset: 0, zIndex: 150,
              background: 'rgba(0,0,0,0.4)',
            }}
          />
        )}
      </>
    );
  }

  // ── Desktop Left Sidebar (unchanged layout) ──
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
        <p style={{ fontSize: '0.8rem', color: '#94a3b8', margin: 0, fontWeight: 500 }}>
          {completedCount}/30 Premium 3D Icons
        </p>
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
                    onClick={() => handleSelect(icon.id)}
                    style={{
                      textAlign: 'left', padding: '0.75rem 1rem',
                      background: isActive ? 'rgba(56, 189, 248, 0.15)' : 'transparent',
                      border: `1px solid ${isActive ? 'rgba(56, 189, 248, 0.3)' : 'transparent'}`,
                      borderRadius: '8px', cursor: 'pointer', transition: 'all 0.2s cubic-bezier(0.4, 0, 0.2, 1)',
                      color: isActive ? '#38bdf8' : '#cbd5e1',
                      display: 'flex', justifyContent: 'space-between', alignItems: 'center',
                      fontFamily: 'Inter, system-ui, sans-serif',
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

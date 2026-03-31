import { useState } from "react";
import { useTheme, THEME_PRESETS, DEFAULT_THEME, type ThemeConfig } from "../../contexts/ThemeContext";

// ─── Slider row ──────────────────────────────────────────────────────────────

interface SliderRowProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  onChange: (v: number) => void;
}

function SliderRow({ label, value, min, max, step, onChange }: SliderRowProps) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontSize: 11, color: "#94a3b8", letterSpacing: "0.04em", textTransform: "uppercase" }}>
          {label}
        </span>
        <span style={{ fontSize: 11, color: "#e2e8f0", fontVariantNumeric: "tabular-nums", minWidth: 28, textAlign: "right" }}>
          {value.toFixed(1)}
        </span>
      </div>
      <input
        type="range"
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(parseFloat(e.target.value))}
        style={{ width: "100%", accentColor: "#0ea5e9", cursor: "pointer" }}
      />
    </div>
  );
}

// ─── Color row ───────────────────────────────────────────────────────────────

interface ColorRowProps {
  label: string;
  value: string;
  onChange: (v: string) => void;
}

function ColorRow({ label, value, onChange }: ColorRowProps) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
      <span style={{ fontSize: 11, color: "#94a3b8", letterSpacing: "0.04em", textTransform: "uppercase" }}>
        {label}
      </span>
      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        <span style={{ fontSize: 11, color: "#64748b", fontFamily: "monospace" }}>{value}</span>
        <label style={{ cursor: "pointer", position: "relative", width: 28, height: 28 }}>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: 6,
              background: value,
              border: "2px solid rgba(255,255,255,0.15)",
              boxShadow: `0 0 8px ${value}55`,
              cursor: "pointer",
            }}
          />
          <input
            type="color"
            value={value}
            onChange={(e) => onChange(e.target.value)}
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "100%",
              height: "100%",
              opacity: 0,
              cursor: "pointer",
            }}
          />
        </label>
      </div>
    </div>
  );
}

// ─── Section header ──────────────────────────────────────────────────────────

function SectionHeader({ children }: { children: string }) {
  return (
    <p
      style={{
        fontSize: 10,
        fontWeight: 700,
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        color: "#475569",
        margin: "12px 0 6px",
        paddingBottom: 4,
        borderBottom: "1px solid rgba(255,255,255,0.06)",
      }}
    >
      {children}
    </p>
  );
}

// ─── Divider ─────────────────────────────────────────────────────────────────

function Divider() {
  return <div style={{ height: 1, background: "rgba(255,255,255,0.06)", margin: "8px 0" }} />;
}

// ─── Main panel ──────────────────────────────────────────────────────────────

interface ThemePanelProps {
  selectedIconId?: string;
}

export function ThemePanel({ selectedIconId }: ThemePanelProps) {
  const [open, setOpen] = useState(false);
  const { theme, setTheme, updateTheme, resetTheme } = useTheme();

  const update = <K extends keyof ThemeConfig>(key: K, value: ThemeConfig[K]) =>
    updateTheme({ [key]: value } as Partial<ThemeConfig>);

  const showExtraColors = ["pie-chart", "server-node", "notification-bell", "sliders-control", "task-checklist"].includes(selectedIconId || "");
  const color3Label = 
    selectedIconId === "server-node" ? "Casing" : 
    selectedIconId === "notification-bell" ? "Bell Rim" :
    selectedIconId === "sliders-control" ? "Right Slider" :
    selectedIconId === "task-checklist" ? "Clip" :
    "Slice C";
  const color4Label = 
    selectedIconId === "server-node" ? "Blades" : 
    selectedIconId === "notification-bell" ? "Waves" :
    selectedIconId === "sliders-control" ? "Base" :
    selectedIconId === "task-checklist" ? "Text Lines" :
    "Slice D";

  const isDefault =
    theme.primaryColor === DEFAULT_THEME.primaryColor &&
    theme.accentColor === DEFAULT_THEME.accentColor &&
    theme.color3 === DEFAULT_THEME.color3 &&
    theme.color4 === DEFAULT_THEME.color4 &&
    theme.animationIntensity === DEFAULT_THEME.animationIntensity &&
    theme.ambientIntensity === DEFAULT_THEME.ambientIntensity &&
    theme.mainLightIntensity === DEFAULT_THEME.mainLightIntensity &&
    theme.rimLightIntensity === DEFAULT_THEME.rimLightIntensity &&
    theme.environmentIntensity === DEFAULT_THEME.environmentIntensity &&
    theme.bloomIntensity === DEFAULT_THEME.bloomIntensity;

  return (
    <>
      {/* Toggle button */}
      <button
        onClick={() => setOpen((v) => !v)}
        title="Theme & Appearance"
        style={{
          position: "fixed",
          bottom: 24,
          right: 24,
          zIndex: 200,
          width: 44,
          height: 44,
          borderRadius: "50%",
          border: "1px solid rgba(255,255,255,0.12)",
          background: open
            ? "rgba(14, 165, 233, 0.25)"
            : "rgba(15, 23, 42, 0.85)",
          backdropFilter: "blur(12px)",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          boxShadow: open
            ? `0 0 0 1px #0ea5e9, 0 4px 24px rgba(14,165,233,0.3)`
            : "0 2px 12px rgba(0,0,0,0.5)",
          transition: "all 0.2s ease",
          color: open ? "#0ea5e9" : "#94a3b8",
        }}
        aria-label="Toggle theme panel"
        aria-expanded={open}
      >
        {/* Palette icon */}
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
          <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
          <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
          <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
          <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
        </svg>
      </button>

      {/* Panel */}
      {open && (
        <div
          style={{
            position: "fixed",
            bottom: 80,
            right: 24,
            zIndex: 199,
            width: 280,
            maxHeight: "calc(100dvh - 120px)",
            overflowY: "auto",
            background: "rgba(10, 15, 28, 0.92)",
            backdropFilter: "blur(20px)",
            border: "1px solid rgba(255,255,255,0.08)",
            borderRadius: 16,
            boxShadow: "0 8px 40px rgba(0,0,0,0.6)",
            padding: "16px 16px 20px",
            color: "#e2e8f0",
          }}
        >
          {/* Header */}
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
            <span style={{ fontSize: 13, fontWeight: 600, color: "#f1f5f9", letterSpacing: "0.02em" }}>
              Appearance
            </span>
            {!isDefault && (
              <button
                onClick={resetTheme}
                style={{
                  fontSize: 11,
                  color: "#64748b",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "2px 6px",
                  borderRadius: 4,
                  transition: "color 0.15s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#94a3b8")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "#64748b")}
              >
                Reset
              </button>
            )}
          </div>

          {/* Presets */}
          <SectionHeader>Presets</SectionHeader>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginBottom: 4 }}>
            {THEME_PRESETS.map((preset) => {
              const active =
                theme.primaryColor === preset.theme.primaryColor &&
                theme.accentColor === preset.theme.accentColor;
              return (
                <button
                  key={preset.name}
                  onClick={() => setTheme(preset.theme)}
                  title={preset.name}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 5,
                    padding: "4px 8px",
                    borderRadius: 6,
                    border: active
                      ? `1px solid ${preset.theme.primaryColor}`
                      : "1px solid rgba(255,255,255,0.08)",
                    background: active
                      ? `${preset.theme.primaryColor}22`
                      : "rgba(255,255,255,0.04)",
                    cursor: "pointer",
                    transition: "all 0.15s",
                  }}
                >
                  <span
                    style={{
                      width: 8,
                      height: 8,
                      borderRadius: "50%",
                      background: preset.theme.primaryColor,
                      boxShadow: `0 0 4px ${preset.theme.primaryColor}`,
                      flexShrink: 0,
                    }}
                  />
                  <span
                    style={{
                      fontSize: 11,
                      color: active ? preset.theme.primaryColor : "#94a3b8",
                      fontWeight: active ? 600 : 400,
                    }}
                  >
                    {preset.name}
                  </span>
                </button>
              );
            })}
          </div>

          <Divider />

          {/* Colors */}
          <SectionHeader>Colors</SectionHeader>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <ColorRow
              label="Primary"
              value={theme.primaryColor}
              onChange={(v) => update("primaryColor", v)}
            />
            <ColorRow
              label="Accent"
              value={theme.accentColor}
              onChange={(v) => update("accentColor", v)}
            />
            {showExtraColors && (
              <>
                <ColorRow
                  label={color3Label}
                  value={theme.color3}
                  onChange={(v) => update("color3", v)}
                />
                <ColorRow
                  label={color4Label}
                  value={theme.color4}
                  onChange={(v) => update("color4", v)}
                />
              </>
            )}
          </div>

          <Divider />

          {/* Lighting */}
          <SectionHeader>Lighting</SectionHeader>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <SliderRow
              label="Ambient"
              value={theme.ambientIntensity}
              min={0}
              max={2}
              step={0.05}
              onChange={(v) => update("ambientIntensity", v)}
            />
            <SliderRow
              label="Key Light"
              value={theme.mainLightIntensity}
              min={0}
              max={3}
              step={0.1}
              onChange={(v) => update("mainLightIntensity", v)}
            />
            <SliderRow
              label="Rim Light"
              value={theme.rimLightIntensity}
              min={0}
              max={2}
              step={0.05}
              onChange={(v) => update("rimLightIntensity", v)}
            />
            <SliderRow
              label="Environment"
              value={theme.environmentIntensity}
              min={0}
              max={2}
              step={0.05}
              onChange={(v) => update("environmentIntensity", v)}
            />
          </div>

          <Divider />

          {/* Effects */}
          <SectionHeader>Effects</SectionHeader>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            <SliderRow
              label="Bloom"
              value={theme.bloomIntensity}
              min={0}
              max={3}
              step={0.1}
              onChange={(v) => update("bloomIntensity", v)}
            />
            <SliderRow
              label="Animation"
              value={theme.animationIntensity}
              min={0}
              max={2}
              step={0.05}
              onChange={(v) => update("animationIntensity", v)}
            />
          </div>
        </div>
      )}
    </>
  );
}
# r3f-3d-icons

30 animated, themeable 3D icons for [React Three Fiber](https://github.com/pmndrs/react-three-fiber), built from code with no model files.

![Six of the icons animating](docs-assets/demo.gif)

**[Live demo](https://3d-packs.vercel.app)**: browse all 30 icons and change the colors, lighting and animation speed.

## Install

```bash
npm install r3f-3d-icons three @react-three/fiber @react-three/drei
```

Requires React 19, `@react-three/fiber` 9, `@react-three/drei` 10 and `three` 0.159 or newer. Developed and tested with `three` 0.183.

## Quick start

```tsx
import { Canvas } from '@react-three/fiber'
import { DatabaseIcon } from 'r3f-3d-icons'

export function App() {
  return (
    <div style={{ height: 400 }}>
      <Canvas camera={{ position: [3, 2, 5], fov: 45 }}>
        <ambientLight intensity={1} />
        <directionalLight position={[5, 8, 5]} intensity={2} />
        <DatabaseIcon primaryColor="#3b82f6" accentColor="#10b981" />
      </Canvas>
    </div>
  )
}
```

The icons must be inside a `<Canvas>`. For the glossy, glowing look of the demo, add drei's `<Environment preset="studio" />` and a `Bloom` pass from `@react-three/postprocessing`. See [ShowcaseScene.tsx](src/scenes/ShowcaseScene.tsx).

## Icons

![All 30 icons](docs-assets/all-icons.png)

| Category | Components |
| --- | --- |
| AI | `AIChatbotIcon` `RobotHeadIcon` `NeuralNetworkIcon` `AIBrainCPUIcon` `AIChipIcon` `MachineLearningIcon` `SyncDataIcon` `AutomationGearIcon` `VoiceAssistantIcon` `AICloudModelIcon` |
| Dashboard | `AnalyticsDashboardIcon` `UserProfileIcon` `NotificationBellIcon` `SlidersControlIcon` `WidgetCardIcon` `CalendarIcon` `EmailInboxIcon` `TeamCollaborationIcon` `TaskChecklistIcon` `FileUploadIcon` |
| Security | `SecureShieldIcon` `LockSystemIcon` `PasswordKeyIcon` `FirewallIcon` `EncryptedFolderIcon` |
| Data | `BarChartIcon` `PieChartIcon` `GrowthArrowIcon` `DatabaseIcon` `ServerNodeIcon` |

## Props

| Prop | Type | Description |
| --- | --- | --- |
| `primaryColor` | `string` | Main body color |
| `accentColor` | `string` | Glowing and secondary parts |
| `color3`, `color4` | `string` | Extra colors, used by the pie chart, bell, sliders, checklist and server icons |
| `scale` | `number` | Size multiplier |
| `animationIntensity` | `number` | Animation speed multiplier, default `1` |

Default colors and scale differ between icons.

## Good to know

- All 30 icons together are about 220 KB of JavaScript (36 KB gzipped), plus the peer dependencies.
- `AIBrainCPUIcon`, `AIChipIcon` and `CalendarIcon` draw text with drei's `<Text>`, which downloads a font from a CDN at runtime.
- 23 icons render their own contact shadow, an extra render pass each. Keep the number of icons per canvas small.
- Some parts have fixed colors, such as the avatars in `TeamCollaborationIcon` and the platform under icons 20 to 30.
- Each icon is a live 3D scene. For small static icons in a toolbar, SVG is a better choice.

## Examples

```bash
npm install
npm run dev
```

Then open [the basic example](examples/basic/main.tsx) at `http://localhost:5173/examples/basic/` or [the gallery](examples/gallery/main.tsx) at `http://localhost:5173/examples/gallery/`.

## Contributing

Contributions are welcome. [CONTRIBUTING.md](CONTRIBUTING.md) has setup steps and a list of good first issues. More detail is in the [documentation](documentation/index.md).

## License

[MIT](LICENSE) (c) Ahmed Nadhim Obaed

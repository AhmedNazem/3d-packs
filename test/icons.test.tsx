import { create } from '@react-three/test-renderer'
import { Mesh } from 'three'
import { describe, expect, it } from 'vitest'
import * as icons from '../src'
import { ICON_REGISTRY } from '../src/lib/iconRegistry'

const entries = Object.entries(icons)

describe('package exports', () => {
  it('exports one component per icon in the showcase registry', () => {
    expect(entries).toHaveLength(ICON_REGISTRY.length)
  })
})

describe.each(entries)('%s', (_name, Icon) => {
  it('mounts, draws meshes, animates and unmounts', async () => {
    const renderer = await create(<Icon />)
    let meshes = 0
    renderer.scene.instance.traverse((object) => {
      if (object instanceof Mesh) meshes += 1
    })
    expect(meshes).toBeGreaterThan(0)
    await renderer.advanceFrames(5, 0.1)
    await renderer.unmount()
  })

  it('applies the scale prop', async () => {
    const renderer = await create(<Icon scale={2} />)
    expect(renderer.scene.children[0].instance.scale.x).toBeCloseTo(2)
    await renderer.unmount()
  })
})

describe('prefers-reduced-motion', () => {
  it('shows charts at full height on the first frame instead of animating them in', async () => {
    const original = window.matchMedia
    window.matchMedia = ((query: string) => ({ ...original(query), matches: true })) as typeof window.matchMedia
    try {
      for (const Icon of [icons.BarChartIcon, icons.PieChartIcon, icons.GrowthArrowIcon]) {
        const renderer = await create(<Icon />)
        await renderer.advanceFrames(1, 0.001)
        renderer.scene.instance.traverse((object) => expect(object.scale.y).toBeGreaterThan(0.8))
        await renderer.unmount()
      }
    } finally {
      window.matchMedia = original
    }
  })
})

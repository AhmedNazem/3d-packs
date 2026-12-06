import { vi } from 'vitest'

// React's act() needs this flag outside of a testing framework that sets it.
Object.assign(globalThis, { IS_REACT_ACT_ENVIRONMENT: true })

// jsdom has no matchMedia; report "no motion preference" so animations run.
window.matchMedia = vi.fn(() => ({
  matches: false,
  addEventListener: vi.fn(),
  removeEventListener: vi.fn(),
})) as unknown as typeof window.matchMedia

// Text downloads a font and ContactShadows needs a real WebGL context, so both are stubbed.
vi.mock('@react-three/drei', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@react-three/drei')>()),
  Text: () => null,
  ContactShadows: () => null,
}))

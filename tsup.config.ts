import { defineConfig } from 'tsup'

export default defineConfig({
  entry: ['src/index.ts'],
  outDir: 'dist-lib',
  tsconfig: 'tsconfig.app.json',
  format: 'esm',
  target: 'es2022',
  dts: true,
  clean: true,
  // Icons use hooks, so frameworks with Server Components must treat them as client code.
  banner: { js: '"use client";' },
})

import { defineConfig } from 'vitest/config'

export default defineConfig({
  // R3F packages list their ESM build under "module".
  resolve: { mainFields: ['module', 'main'] },
  ssr: { resolve: { mainFields: ['module', 'main'] } },
  test: {
    include: ['test/**/*.test.tsx'],
    environment: 'jsdom',
    setupFiles: ['test/setup.ts'],
    // Process these through Vite so everything shares one copy of three.
    // Two copies break R3F, which compares constructors.
    server: { deps: { inline: [/@react-three/, /three-stdlib/] } },
  },
})

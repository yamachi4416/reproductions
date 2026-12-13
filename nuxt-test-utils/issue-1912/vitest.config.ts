import { defineVitestConfig } from '@nuxt/test-utils/config'

export default defineVitestConfig({
  test: {
    environment: 'nuxt',
    execArgv: ['--import', new URL('./vue-esm-bundler-hook.mjs', import.meta.url).href],
    setupFiles: ['./setup.vitest.ts'],
  },
})

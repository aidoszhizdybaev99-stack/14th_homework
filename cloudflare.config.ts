import { bindings, defineConfig } from 'cf/config'
import * as entrypoint from './worker/index.ts' with { type: 'cf-worker' }

export default defineConfig({
  worker: {
    name: '14th-homework',
    compatibilityDate: '2026-12-16',
    entrypoint,
    env: {
      STOCK: bindings.kv(),
    },
    assets: {
      notFoundHandling: 'single-page-application',
      runWorkerFirst: ['/api/*'],
    },
    observability: { enabled: true },
  },
})

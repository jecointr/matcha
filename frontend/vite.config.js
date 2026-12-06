import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import inject from '@rollup/plugin-inject'

const processBrowser = resolve(dirname(fileURLToPath(import.meta.url)), 'node_modules/process/browser.js')

// simple-peer uses the browser WebRTC API and only needs stream/buffer shims.
// Aliasing those (instead of vite-plugin-node-polyfills) keeps crypto-browserify
// and the unpatched `elliptic` package out of the tree. `process` is a free
// global inside readable-stream and util, so it is injected as an import.
const shimmed = [
  '**/node_modules/util/**',
  '**/node_modules/readable-stream/**',
  '**/node_modules/stream-browserify/**',
  '**/node_modules/string_decoder/**',
  '**/node_modules/simple-peer/**',
  '**/node_modules/safe-buffer/**',
]

function processInject() {
  return inject({
    include: shimmed,
    modules: { process: processBrowser },
  })
}

export default defineConfig({
  plugins: [react(), processInject()],
  resolve: {
    alias: [
      { find: /^stream$/, replacement: 'stream-browserify' },
      { find: /^buffer$/, replacement: 'buffer' },
      { find: /^events$/, replacement: 'events' },
      { find: /^util$/, replacement: 'util' },
      // Exact match: a prefix alias would rewrite `process/browser` itself.
      { find: /^process$/, replacement: processBrowser },
    ],
  },
  define: {
    global: 'globalThis',
  },
  optimizeDeps: {
    rolldownOptions: {
      plugins: [processInject()],
    },
  },
  server: {
    host: '0.0.0.0',
    port: 5173,
    watch: {
      usePolling: true
    }
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})

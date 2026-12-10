import { defineConfig } from 'vite'

export default defineConfig(({ command }) => ({
  // GitHub Pages serves the site from /portfolio/, the dev server from /.
  base: command === 'build' ? '/portfolio/' : '/',
  server: { port: 5197, strictPort: true },
}))

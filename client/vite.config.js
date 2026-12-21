import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const src = path.resolve(__dirname, 'src')

export default defineConfig({
  plugins: [react()],
  base: './',
  resolve: {
    alias: {
      src,
      app: path.join(src, 'app'),
      routes: path.join(src, 'routes'),
      components: path.join(src, 'components'),
      utils: path.join(src, 'utils'),
      features: path.join(src, 'features'),
    },
  },
  server: { port: 3000 },
  build: { outDir: 'dist' },
})

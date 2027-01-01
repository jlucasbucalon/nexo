import { defineConfig } from 'vite'
import path from 'path'
import { fileURLToPath } from 'url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  root: __dirname,
  base: '/',
  publicDir: false,
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
    rollupOptions: {
      input: {
        home: path.resolve(__dirname, 'index.html'),
        client: path.resolve(__dirname, 'client/index.html'),
        cms: path.resolve(__dirname, 'app/cms/index.html'),
        user: path.resolve(__dirname, 'app/user/index.html'),
      },
    },
  },
  server: {
    middlewareMode: true,
    hmr: { port: 24678 },
  },
})
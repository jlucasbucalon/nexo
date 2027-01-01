import { defineConfig } from 'vite'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))

// O runtime do Nexo carrega em tempo de execução arquivos que não são
// imports do bundle: configuração e páginas de cada cliente
// (/@usuario/index.json, /@usuario/home.html), componentes
// (/src/components/...) e módulos dinâmicos (/src/modules/...).
// Este plugin copia esses arquivos para o dist/ mantendo os mesmos
// caminhos públicos usados pelo servidor Express.
function copyRuntimeFiles() {
  return {
    name: 'nexo-copy-runtime-files',
    apply: 'build',
    closeBundle() {
      const dist = path.resolve(__dirname, 'dist')
      const copy = (from, to) => {
        const source = path.resolve(__dirname, from)
        if (!fs.existsSync(source)) return
        fs.cpSync(source, path.resolve(dist, to), { recursive: true })
      }

      const clientDir = path.resolve(__dirname, 'client')
      for (const entry of fs.readdirSync(clientDir)) {
        if (!entry.startsWith('@')) continue
        copy(`client/${entry}`, entry)
        // A Vercel serve o sistema de arquivos antes dos rewrites: sem um
        // index.html dentro de /@usuario, a rota devolve o index.json.
        // Copiar o template do cliente faz /@usuario abrir o perfil.
        const template = path.resolve(dist, 'client/index.html')
        if (fs.existsSync(template)) {
          fs.copyFileSync(template, path.resolve(dist, entry, 'index.html'))
        }
      }

      copy('client/pages', 'client/pages')
      copy('client/global.css', 'global.css')
      copy('src/components', 'src/components')
      copy('src/modules', 'src/modules')
    },
  }
}

export default defineConfig({
  root: __dirname,
  base: '/',
  publicDir: 'public',
  plugins: [copyRuntimeFiles()],
  build: {
    outDir: path.resolve(__dirname, 'dist'),
    emptyOutDir: true,
    sourcemap: false,
    rollupOptions: {
      input: {
        home: path.resolve(__dirname, 'index.html'),
        client: path.resolve(__dirname, 'client/index.html'),
        cms: path.resolve(__dirname, 'app/cms/index.html'),
        user: path.resolve(__dirname, 'app/user/index.html'),
      },
      external: [/^\/src\//],
    },
  },
  server: {
    middlewareMode: true,
    hmr: { port: 24678 },
  },
})

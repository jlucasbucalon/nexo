// ==================================================
// NEXO
// SERVER
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import express from 'express'

import compression from 'compression'

import fs from 'fs'

import path from 'path'

import { fileURLToPath } from 'url'

import { registerCmsRoutes } from './src/cms/routes/index.js'

import { registerAuthRoutes } from './src/cms/routes/auth.js'

import { validateClientUsername } from './src/cms/client/index.js'
import { renderPublicMetadata } from './src/cms/seo.js'

// ==================================================
// PATHS
// ==================================================

const __filename = fileURLToPath(import.meta.url)

const __dirname = path.dirname(__filename)

// ==================================================
// APP
// ==================================================

const app = express()

const port = process.env.PORT || 3000

// ==================================================
// PATHS DO PROJETO
// ==================================================

const clientDir = path.join(__dirname, 'client')

const srcDir = path.join(__dirname, 'src')

const appDir = path.join(__dirname, 'app')

const cmsDir = path.join(appDir, 'cms')

const userDir = path.join(appDir, 'user')

// ==================================================
// MIDDLEWARE
// ==================================================

// --------------------------------------------------
// SECURITY HEADERS
// --------------------------------------------------

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff')
  res.setHeader('X-Frame-Options', 'DENY')
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin')
  res.setHeader(
    'Permissions-Policy',
    'camera=(), microphone=(), geolocation=()'
  )

  next()
})

// --------------------------------------------------
// CORS (front na Vercel -> back na Render)
// --------------------------------------------------
//
// O front público roda na Vercel e chama esta API
// cross-site, com o cookie de sessão. Só origens do
// projeto Nexo (aliases *.vercel.app), localhost de
// desenvolvimento e origens extras listadas em
// FRONTEND_ORIGINS (separadas por vírgula) são aceitas.

const extraFrontendOrigins = (process.env.FRONTEND_ORIGINS || '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean)

function isAllowedFrontendOrigin(origin) {
  if (!origin) return false
  if (extraFrontendOrigins.includes(origin)) return true
  if (/^https:\/\/nexo[a-z0-9-]*\.vercel\.app$/.test(origin)) {
    return true
  }
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
}

app.use((req, res, next) => {
  const origin = req.headers.origin

  if (isAllowedFrontendOrigin(origin)) {
    res.setHeader('Access-Control-Allow-Origin', origin)
    res.setHeader('Access-Control-Allow-Credentials', 'true')
    res.setHeader('Vary', 'Origin')
  }

  if (req.method === 'OPTIONS') {
    if (isAllowedFrontendOrigin(origin)) {
      res.setHeader(
        'Access-Control-Allow-Methods',
        'GET, POST, PUT, PATCH, DELETE, OPTIONS'
      )
      res.setHeader(
        'Access-Control-Allow-Headers',
        req.headers['access-control-request-headers'] ||
          'Content-Type'
      )
      res.setHeader('Access-Control-Max-Age', '86400')
    }
    res.status(204).end()
    return
  }

  next()
})

// --------------------------------------------------
// JSON
// --------------------------------------------------

app.use(express.json({ limit: '1mb' }))

// --------------------------------------------------
// COMPRESSION (gzip)
// --------------------------------------------------

app.use(compression())

// --------------------------------------------------
// CACHE HEADERS
// HTML sempre revalida; assets estáticos com cache
// curto e revalidação (o conteúdo de cliente muda).
// --------------------------------------------------

app.use((req, res, next) => {
  if (req.path.endsWith('.html') || req.path === '/') {
    res.setHeader('Cache-Control', 'public, max-age=0, must-revalidate')
  }
  next()
})

// ==================================================
// SRC
// ==================================================

// --------------------------------------------------
// PUBLIC SRC
// --------------------------------------------------

// Arquivos públicos (robots.txt, sitemap.xml, favicon)
app.use(express.static(path.join(__dirname, 'public'), { index: false }))

app.use(
  '/src',
  express.static(srcDir, {
    index: false,
  })
)

// ==================================================
// CMS APPLICATION
// ==================================================

// --------------------------------------------------
// CMS STATIC
// --------------------------------------------------

app.use(
  '/app/cms',
  express.static(cmsDir, {
    index: false,
  })
)

// --------------------------------------------------
// CMS ENTRY
// --------------------------------------------------

app.get('/cms', (req, res) => {
  const indexFile = path.join(cmsDir, 'index.html')

  if (!fs.existsSync(indexFile)) {
    res.status(500).send('Aplicação do CMS não encontrada.')

    return
  }

  res.sendFile(indexFile)
})

// ==================================================
// USER APPLICATION
// ==================================================

// --------------------------------------------------
// USER STATIC
// --------------------------------------------------

app.use(
  '/app/user',
  express.static(userDir, {
    index: false,
  })
)

// --------------------------------------------------
// USER FILES FALLBACK
// --------------------------------------------------

app.get('/app/user/*path', (req, res, next) => {
  const relativePath = Array.isArray(req.params.path)
    ? req.params.path.join('/')
    : req.params.path

  if (typeof relativePath !== 'string' || !relativePath) {
    next()

    return
  }

  const requestedFile = path.resolve(userDir, relativePath)

  const resolvedUserDir = path.resolve(userDir)

  if (
    requestedFile !== resolvedUserDir &&
    !requestedFile.startsWith(
      `${resolvedUserDir}${path.sep}`
    )
  ) {
    res.status(403).send('Acesso ao arquivo não permitido.')

    return
  }

  if (!fs.existsSync(requestedFile)) {
    next()

    return
  }

  const stat = fs.statSync(requestedFile)

  if (!stat.isFile()) {
    next()

    return
  }

  res.sendFile(requestedFile)
})

// --------------------------------------------------
// USER APPLICATION
// --------------------------------------------------

function sendUserApplication(req, res) {
  const indexFile = path.join(userDir, 'index.html')

  if (!fs.existsSync(indexFile)) {
    res
      .status(500)
      .send('Aplicação do usuário não encontrada.')

    return
  }

  res.sendFile(indexFile)
}

// --------------------------------------------------
// USER ENTRY
// --------------------------------------------------

app.get('/user', sendUserApplication)

// --------------------------------------------------
// USER REGISTER
// --------------------------------------------------

app.get('/user/register', sendUserApplication)

// --------------------------------------------------
// USER LOGIN
// --------------------------------------------------

app.get('/user/login', sendUserApplication)

// ==================================================
// ARQUIVOS GLOBAIS
// ==================================================

// --------------------------------------------------
// GLOBAL CSS
// --------------------------------------------------

app.get('/global.css', (req, res) => {
  const file = path.join(clientDir, 'global.css')

  if (!fs.existsSync(file)) {
    res.status(404).send('global.css não encontrado')

    return
  }

  res.sendFile(file)
})

// ==================================================
// AUTH API
// ==================================================

// --------------------------------------------------
// REGISTER AUTH ROUTES
// --------------------------------------------------

registerAuthRoutes(app, clientDir)

// ==================================================
// CMS API
// ==================================================

// --------------------------------------------------
// REGISTER CMS ROUTES
// --------------------------------------------------

registerCmsRoutes(app, clientDir)

// ==================================================
// PUBLIC CLIENT
// ==================================================

// --------------------------------------------------
// CLIENT TEMPLATE
// --------------------------------------------------

app.get('/@:username', async (req, res) => {
  // ----------------------------------------------
  // VALIDATE USERNAME
  // ----------------------------------------------

  const validation = validateClientUsername(
    req.params.username
  )

  if (!validation.valid) {
    res.status(404).send('Cliente não encontrado')

    return
  }

  const username = validation.value

  // ----------------------------------------------
  // CLIENT PATH
  // ----------------------------------------------

  const clientPath = path.join(clientDir, `@${username}`)

  // ----------------------------------------------
  // VERIFY CLIENT
  // ----------------------------------------------

  if (!fs.existsSync(clientPath)) {
    res.status(404).send('Cliente não encontrado')

    return
  }

  // ----------------------------------------------
  // CENTRAL TEMPLATE
  // ----------------------------------------------

  const indexFile = path.join(clientDir, 'index.html')

  if (!fs.existsSync(indexFile)) {
    res.status(500).send('Template central não encontrado')

    return
  }

  // ----------------------------------------------
  // RESPONSE
  // ----------------------------------------------

  try {
    const [template, configContent] = await Promise.all([
      fs.promises.readFile(indexFile, 'utf8'),
      fs.promises.readFile(
        path.join(clientPath, 'index.json'),
        'utf8'
      ),
    ])
    const config = JSON.parse(configContent)

    res
      .type('html')
      .send(
        renderPublicMetadata(
          template,
          config?.meta,
          `/@${username}`
        )
      )
  } catch (error) {
    console.error(
      `[NEXO] Não foi possível preparar a página pública de @${username}:`,
      error
    )

    res.status(500).send('Não foi possível carregar o perfil.')
  }
})

// ==================================================
// CLIENT ASSETS
// ==================================================
//
// URLs públicas:
//
// /@usuario/constant/images/arquivo.png
// /@usuario/constant/icons/icone.svg
// /@usuario/constant/midias/audio.mp3
//
// O username é validado antes de qualquer acesso
// ao sistema de arquivos.
//

// --------------------------------------------------
// CLIENT ASSET ROUTE
// --------------------------------------------------

app.get(
  '/@:username/constant/:assetType/:filename',
  (req, res) => {
    // ----------------------------------------------
    // VALIDATE USERNAME
    // ----------------------------------------------

    const validation = validateClientUsername(
      req.params.username
    )

    if (!validation.valid) {
      res.status(404).send('Cliente não encontrado')

      return
    }

    const username = validation.value

    // ----------------------------------------------
    // VALIDATE ASSET TYPE
    // ----------------------------------------------

    const allowedAssetTypes = {
      images: 'images',
      icons: 'icons',
      midias: 'midias',
    }

    const assetDirectory =
      allowedAssetTypes[req.params.assetType]

    if (!assetDirectory) {
      res.status(404).send('Tipo de asset não encontrado')

      return
    }

    // ----------------------------------------------
    // VALIDATE FILENAME
    // ----------------------------------------------

    const filename = req.params.filename

    if (
      typeof filename !== 'string' ||
      !filename ||
      filename !== path.basename(filename)
    ) {
      res.status(404).send('Asset não encontrado')

      return
    }

    // ----------------------------------------------
    // CLIENT PATH
    // ----------------------------------------------

    const clientPath = path.join(clientDir, `@${username}`)

    // ----------------------------------------------
    // ASSET DIRECTORY
    // ----------------------------------------------

    const assetDirectoryPath = path.join(
      clientPath,
      'constant',
      assetDirectory
    )

    // ----------------------------------------------
    // ASSET PATH
    // ----------------------------------------------

    const assetPath = path.join(
      assetDirectoryPath,
      filename
    )

    // ----------------------------------------------
    // SECURITY CHECK
    // ----------------------------------------------

    const resolvedDirectory = path.resolve(
      assetDirectoryPath
    )

    const resolvedAssetPath = path.resolve(assetPath)

    if (
      !resolvedAssetPath.startsWith(
        `${resolvedDirectory}${path.sep}`
      )
    ) {
      res
        .status(403)
        .send('Acesso ao arquivo não permitido.')

      return
    }

    // ----------------------------------------------
    // VERIFY FILE
    // ----------------------------------------------

    if (!fs.existsSync(resolvedAssetPath)) {
      res.status(404).send('Asset não encontrado')

      return
    }

    const stat = fs.statSync(resolvedAssetPath)

    if (!stat.isFile()) {
      res.status(404).send('Asset não encontrado')

      return
    }

    // ----------------------------------------------
    // RESPONSE
    // ----------------------------------------------

    res.sendFile(resolvedAssetPath)
  }
)

// ==================================================
// CLIENT FILES
// ==================================================
//
// Arquivos públicos restantes do cliente:
//
// /@usuario/home.html
// /@usuario/arquivo.css
// /@usuario/arquivo.js
//
// Os assets possuem uma rota própria acima.
//

// --------------------------------------------------
// SERVE CLIENT FILES
// --------------------------------------------------

app.use('/@:username', (req, res, next) => {
  // ----------------------------------------------
  // VALIDATE USERNAME
  // ----------------------------------------------

  const validation = validateClientUsername(
    req.params.username
  )

  if (!validation.valid) {
    res.status(404).send('Cliente não encontrado')

    return
  }

  const username = validation.value

  // ----------------------------------------------
  // CLIENT PATH
  // ----------------------------------------------

  const clientPath = path.join(clientDir, `@${username}`)

  // ----------------------------------------------
  // VERIFY CLIENT
  // ----------------------------------------------

  if (!fs.existsSync(clientPath)) {
    res.status(404).send('Cliente não encontrado')

    return
  }

  // ----------------------------------------------
  // SERVE FILE
  // ----------------------------------------------

  express.static(clientPath, {
    index: false,
  })(req, res, next)
})

// ==================================================
// PUBLIC CLIENT DIRECTORY
// ==================================================

// --------------------------------------------------
// CLIENT STATIC
// --------------------------------------------------

app.use(
  '/client',
  express.static(clientDir, {
    index: false,
  })
)

// ==================================================
// SITE PRINCIPAL
// ==================================================

// --------------------------------------------------
// ROOT
// --------------------------------------------------

app.get('/', (req, res) => {
  const indexFile = path.join(__dirname, 'index.html')

  if (!fs.existsSync(indexFile)) {
    res.status(500).send('index.html não encontrado')

    return
  }

  res.sendFile(indexFile)
})

// ==================================================
// SERVER
// ==================================================

// ==================================================
// VITE (somente desenvolvimento)
// ==================================================
// Em dev, o Vite entra como middleware do Express
// (HMR + transformação dos módulos). Em produção o
// servidor entrega os arquivos como sempre entregou;
// o build do Vite (dist/) é o que a Vercel publica.

if (process.env.NODE_ENV === 'development') {
  const { createServer: createViteServer } = await import('vite')
  const vite = await createViteServer({
    server: { middlewareMode: true },
    appType: 'custom',
  })
  app.use(vite.middlewares)
}

app.listen(port, '0.0.0.0', () => {
  console.log(
    `Servidor rodando em http://localhost:${port}`
  )

  console.log(`Nexo CMS: http://localhost:${port}/cms`)

  console.log(`Nexo User: http://localhost:${port}/user`)

  console.log(
    `Nexo Login: http://localhost:${port}/user/login`
  )

  console.log(
    `Nexo Register: http://localhost:${port}/user/register`
  )
})

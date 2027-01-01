// ==================================================
// NEXO CMS
// ICON ROUTES
// ==================================================

import fs from 'fs/promises'
import path from 'path'

import {
  listClientIcons,
  iconExists,
  removeClientIcon,
  readClientConfig,
  writeClientConfig,
} from '../index.js'

import {
  resolveClientRoot,
  validateClientUsername,
} from '../client/index.js'

import { getRequestSession } from '../auth/index.js'

// ==================================================
// VALIDATE FILENAME
// ==================================================

function validateFilename(filename) {
  // ----------------------------------------------
  // REQUIRED
  // ----------------------------------------------

  if (typeof filename !== 'string' || !filename.trim()) {
    throw new Error('O nome do arquivo é obrigatório.')
  }

  // ----------------------------------------------
  // NORMALIZE
  // ----------------------------------------------

  let value = filename.trim()

  // ----------------------------------------------
  // SECURITY
  // ----------------------------------------------

  if (
    value.includes('/') ||
    value.includes('\\') ||
    value === '.' ||
    value === '..' ||
    value.includes('..')
  ) {
    throw new Error('O nome do arquivo é inválido.')
  }

  // ----------------------------------------------
  // FORCE SVG
  // ----------------------------------------------

  if (!value.toLowerCase().endsWith('.svg')) {
    value += '.svg'
  }

  // ----------------------------------------------
  // SVG ONLY
  // ----------------------------------------------

  if (path.extname(value).toLowerCase() !== '.svg') {
    throw new Error('Apenas arquivos SVG são permitidos.')
  }

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return value
}

// ==================================================
// VALIDATE ICON MODE
// ==================================================

function validateIconMode(mode) {
  if (mode === undefined || mode === null || mode === '') {
    return 'mask'
  }

  if (mode !== 'mask' && mode !== 'color') {
    throw new Error(
      'O modo do ícone deve ser "mask" ou "color".'
    )
  }

  return mode
}

// ==================================================
// VALIDATE SVG
// ==================================================

function validateSvgBuffer(buffer) {
  if (!Buffer.isBuffer(buffer)) {
    throw new Error('O conteúdo do ícone é inválido.')
  }

  if (!buffer.length) {
    throw new Error('O ícone está vazio.')
  }

  const content = buffer.toString('utf8').trim()

  if (!content) {
    throw new Error('O ícone está vazio.')
  }

  // ----------------------------------------------
  // SVG SIGNATURE
  // ----------------------------------------------

  if (!/<svg[\s>]/i.test(content)) {
    throw new Error(
      'O arquivo enviado não é um SVG válido.'
    )
  }

  // ----------------------------------------------
  // BLOCK DATA REFERENCES
  // ----------------------------------------------

  if (/data\s*:/i.test(content)) {
    throw new Error(
      'O SVG não pode conter referências data:.'
    )
  }

  return true
}

// ==================================================
// AUTHORIZATION
// ==================================================

function authorizeUser(req, res) {
  // ----------------------------------------------
  // USERNAME
  // ----------------------------------------------

  const validation = validateClientUsername(
    req.params.username
  )

  if (!validation.valid) {
    res.status(400).json({
      success: false,
      error: validation.error,
    })

    return null
  }

  const username = validation.value

  // ----------------------------------------------
  // SESSION
  // ----------------------------------------------

  const session = getRequestSession(req)

  if (!session) {
    res.status(401).json({
      success: false,
      error: 'Usuário não autenticado.',
    })

    return null
  }

  // ----------------------------------------------
  // OWNER
  // ----------------------------------------------

  if (session.username !== username) {
    res.status(403).json({
      success: false,
      error:
        'Você não tem permissão para acessar este perfil.',
    })

    return null
  }

  return username
}

// ==================================================
// ERROR HELPERS
// ==================================================

function isValidationError(error) {
  const message = error?.message || ''

  return (
    message.includes('obrigatório') ||
    message.includes('deve ser') ||
    message.includes('pode conter') ||
    message.includes('inválido') ||
    message.includes('permitidos') ||
    message.includes('permitido') ||
    message.includes('deve utilizar') ||
    message.includes('não pode conter') ||
    message.includes('deve ser')
  )
}

// ==================================================
// READ ICON CONFIG
// ==================================================

async function readIconConfig(clientPath) {
  const config = await readClientConfig(clientPath)

  if (!config.assets || typeof config.assets !== 'object') {
    config.assets = {}
  }

  if (
    !config.assets.icons ||
    typeof config.assets.icons !== 'object'
  ) {
    config.assets.icons = {}
  }

  return config
}

// ==================================================
// WRITE ICON CONFIG
// ==================================================

async function saveIconConfig(clientPath, config) {
  await writeClientConfig(clientPath, config)
}

// ==================================================
// REGISTER ICON ROUTES
// ==================================================

export function registerIconRoutes(app, clientRoot) {
  // ----------------------------------------------
  // VALIDATE APP
  // ----------------------------------------------

  if (
    !app ||
    typeof app.get !== 'function' ||
    typeof app.post !== 'function' ||
    typeof app.delete !== 'function'
  ) {
    throw new Error('A aplicação Express é obrigatória.')
  }

  // ----------------------------------------------
  // VALIDATE CLIENT ROOT
  // ----------------------------------------------

  if (
    typeof clientRoot !== 'string' ||
    !clientRoot.trim()
  ) {
    throw new Error(
      'O diretório dos clientes é obrigatório.'
    )
  }

  // ==================================================
  // LIST ICONS
  // ==================================================

  app.get(
    '/api/cms/clients/:username/assets/icons',
    async (req, res) => {
      try {
        // --------------------------------------------
        // AUTHORIZATION
        // --------------------------------------------

        const username = authorizeUser(req, res)

        if (!username) {
          return
        }

        // --------------------------------------------
        // CLIENT ROOT
        // --------------------------------------------

        const clientPath = resolveClientRoot(
          clientRoot,
          username
        )

        // --------------------------------------------
        // READ FILES
        // --------------------------------------------

        const icons = await listClientIcons(clientPath)

        // --------------------------------------------
        // READ CONFIG
        // --------------------------------------------

        const config = await readIconConfig(clientPath)

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          icons,
          config: {
            icons: config.assets.icons,
          },
        })
      } catch (error) {
        // --------------------------------------------
        // VALIDATION
        // --------------------------------------------

        if (isValidationError(error)) {
          res.status(400).json({
            success: false,
            error: error.message,
          })

          return
        }

        // --------------------------------------------
        // INTERNAL ERROR
        // --------------------------------------------

        console.error(
          '[NEXO CMS] Erro ao listar ícones:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível listar os ícones.',
        })
      }
    }
  )

  // ==================================================
  // UPLOAD ICON
  // ==================================================

  app.post(
    '/api/cms/clients/:username/assets/icons',
    async (req, res) => {
      try {
        // --------------------------------------------
        // AUTHORIZATION
        // --------------------------------------------

        const username = authorizeUser(req, res)

        if (!username) {
          return
        }

        // --------------------------------------------
        // CLIENT ROOT
        // --------------------------------------------

        const clientPath = resolveClientRoot(
          clientRoot,
          username
        )

        // --------------------------------------------
        // FILENAME
        // --------------------------------------------

        const filename = validateFilename(
          req.body?.filename
        )

        // --------------------------------------------
        // MODE
        // --------------------------------------------

        const mode = validateIconMode(req.body?.mode)

        // --------------------------------------------
        // CONTENT
        // --------------------------------------------

        const content = req.body?.content

        if (
          typeof content !== 'string' ||
          !content.trim()
        ) {
          res.status(400).json({
            success: false,
            error: 'O conteúdo do ícone é obrigatório.',
          })

          return
        }

        // --------------------------------------------
        // DIRECTORY
        // --------------------------------------------

        const iconsDirectory = path.join(
          clientPath,
          'constant',
          'icons'
        )

        await fs.mkdir(iconsDirectory, {
          recursive: true,
        })

        // --------------------------------------------
        // CHECK EXISTS
        // --------------------------------------------

        if (await iconExists(clientPath, filename)) {
          res.status(409).json({
            success: false,
            error: 'Um ícone com esse nome já existe.',
          })

          return
        }

        // --------------------------------------------
        // DECODE
        // --------------------------------------------

        let buffer

        try {
          if (content.startsWith('data:')) {
            const separator = content.indexOf(',')

            if (separator === -1) {
              throw new Error('Formato de ícone inválido.')
            }

            const metadata = content.slice(0, separator)

            if (!metadata.includes(';base64')) {
              throw new Error(
                'O ícone deve utilizar conteúdo base64.'
              )
            }

            const encoded = content.slice(separator + 1)

            buffer = Buffer.from(encoded, 'base64')
          } else {
            buffer = Buffer.from(content, 'base64')
          }
        } catch (error) {
          res.status(400).json({
            success: false,
            error: error.message || 'Ícone inválido.',
          })

          return
        }

        // --------------------------------------------
        // VALIDATE BUFFER
        // --------------------------------------------

        validateSvgBuffer(buffer)

        // --------------------------------------------
        // SAVE FILE
        // --------------------------------------------

        const iconPath = path.join(iconsDirectory, filename)

        await fs.writeFile(iconPath, buffer)

        // --------------------------------------------
        // UPDATE CONFIG
        // --------------------------------------------

        const config = await readIconConfig(clientPath)

        const iconName = path.basename(
          filename,
          path.extname(filename)
        )

        config.assets.icons[iconName] = {
          src: filename,
          mode,
        }

        await saveIconConfig(clientPath, config)

        // --------------------------------------------
        // PUBLIC URL
        // --------------------------------------------

        const publicPath =
          `/@${encodeURIComponent(username)}` +
          `/constant/icons/` +
          `${encodeURIComponent(filename)}`

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.status(201).json({
          success: true,

          icon: {
            filename,
            name: iconName,
            src: filename,
            mode,
            url: publicPath,
            path: publicPath,
          },
        })
      } catch (error) {
        // --------------------------------------------
        // VALIDATION
        // --------------------------------------------

        if (isValidationError(error)) {
          res.status(400).json({
            success: false,
            error: error.message,
          })

          return
        }

        // --------------------------------------------
        // INTERNAL ERROR
        // --------------------------------------------

        console.error(
          '[NEXO CMS] Erro ao enviar ícone:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível salvar o ícone.',
        })
      }
    }
  )

  // ==================================================
  // DELETE ICON
  // ==================================================

  app.delete(
    '/api/cms/clients/:username/assets/icons/:filename',
    async (req, res) => {
      try {
        // --------------------------------------------
        // AUTHORIZATION
        // --------------------------------------------

        const username = authorizeUser(req, res)

        if (!username) {
          return
        }

        // --------------------------------------------
        // CLIENT ROOT
        // --------------------------------------------

        const clientPath = resolveClientRoot(
          clientRoot,
          username
        )

        // --------------------------------------------
        // FILENAME
        // --------------------------------------------

        const filename = validateFilename(
          req.params.filename
        )

        // --------------------------------------------
        // REMOVE FILE
        // --------------------------------------------

        const result = await removeClientIcon(
          clientPath,
          filename
        )

        // --------------------------------------------
        // UPDATE CONFIG
        // --------------------------------------------

        const config = await readIconConfig(clientPath)

        const iconName = path.basename(
          filename,
          path.extname(filename)
        )

        if (
          Object.prototype.hasOwnProperty.call(
            config.assets.icons,
            iconName
          )
        ) {
          delete config.assets.icons[iconName]

          await saveIconConfig(clientPath, config)
        }

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,

          icon: {
            ...result,
            filename,
            name: iconName,
          },
        })
      } catch (error) {
        // --------------------------------------------
        // NOT FOUND
        // --------------------------------------------

        if (error?.message?.includes('não encontrado')) {
          res.status(404).json({
            success: false,
            error: error.message,
          })

          return
        }

        // --------------------------------------------
        // VALIDATION
        // --------------------------------------------

        if (isValidationError(error)) {
          res.status(400).json({
            success: false,
            error: error.message,
          })

          return
        }

        // --------------------------------------------
        // INTERNAL ERROR
        // --------------------------------------------

        console.error(
          '[NEXO CMS] Erro ao remover ícone:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível remover o ícone.',
        })
      }
    }
  )
}

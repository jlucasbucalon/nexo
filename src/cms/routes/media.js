// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import fs from 'fs/promises'

import path from 'path'

import {
  listClientMedia,
  mediaExists,
  removeClientMedia,
} from '../index.js'

import {
  resolveClientRoot,
  validateClientUsername,
} from '../client/index.js'

import { getRequestSession } from '../auth/index.js'

// --------------------------------------------------
// VALIDATE FILENAME
// --------------------------------------------------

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

  const value = filename.trim()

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
  // RETURN
  // ----------------------------------------------

  return value
}

// --------------------------------------------------
// AUTHORIZATION
// --------------------------------------------------

function authorizeUser(req, res) {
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

  const session = getRequestSession(req)

  if (!session) {
    res.status(401).json({
      success: false,
      error: 'Usuário não autenticado.',
    })

    return null
  }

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

// --------------------------------------------------
// REGISTER MEDIA ROUTES
// --------------------------------------------------

export function registerMediaRoutes(app, clientRoot) {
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
  // LIST MEDIA
  // ==================================================

  app.get(
    '/api/cms/clients/:username/assets/media',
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
        // READ
        // --------------------------------------------

        const media = await listClientMedia(clientPath)

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          media,
        })
      } catch (error) {
        // --------------------------------------------
        // VALIDATION
        // --------------------------------------------

        if (
          error?.message?.includes('obrigatório') ||
          error?.message?.includes('deve ser') ||
          error?.message?.includes('pode conter')
        ) {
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
          '[NEXO CMS] Erro ao listar mídias:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível listar as mídias.',
        })
      }
    }
  )

  // ==================================================
  // UPLOAD MEDIA
  // ==================================================

  app.post(
    '/api/cms/clients/:username/assets/media',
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
        // CONTENT
        // --------------------------------------------

        const content = req.body?.content

        if (typeof content !== 'string') {
          res.status(400).json({
            success: false,
            error: 'O conteúdo da mídia é obrigatório.',
          })

          return
        }

        // --------------------------------------------
        // DIRECTORY
        // --------------------------------------------

        const mediaDirectory = path.join(
          clientPath,
          'constant',
          'midias'
        )

        await fs.mkdir(mediaDirectory, {
          recursive: true,
        })

        // --------------------------------------------
        // CHECK EXISTS
        // --------------------------------------------

        if (await mediaExists(clientPath, filename)) {
          res.status(409).json({
            success: false,
            error: 'Uma mídia com esse nome já existe.',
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
              throw new Error('Formato de mídia inválido.')
            }

            const metadata = content.slice(0, separator)

            if (!metadata.includes(';base64')) {
              throw new Error(
                'A mídia deve utilizar conteúdo base64.'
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
            error: error.message || 'Mídia inválida.',
          })

          return
        }

        // --------------------------------------------
        // EMPTY
        // --------------------------------------------

        if (!buffer.length) {
          res.status(400).json({
            success: false,
            error: 'A mídia está vazia.',
          })

          return
        }

        // --------------------------------------------
        // SAVE
        // --------------------------------------------

        const mediaPath = path.join(
          mediaDirectory,
          filename
        )

        await fs.writeFile(mediaPath, buffer)

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.status(201).json({
          success: true,
          media: {
            filename,
            path: `/${username}/constant/midias/${filename}`,
          },
        })
      } catch (error) {
        // --------------------------------------------
        // VALIDATION
        // --------------------------------------------

        if (
          error?.message?.includes('obrigatório') ||
          error?.message?.includes('deve ser') ||
          error?.message?.includes('pode conter') ||
          error?.message?.includes('inválido')
        ) {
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
          '[NEXO CMS] Erro ao enviar mídia:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível salvar a mídia.',
        })
      }
    }
  )

  // ==================================================
  // DELETE MEDIA
  // ==================================================

  app.delete(
    '/api/cms/clients/:username/assets/media/:filename',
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
        // REMOVE
        // --------------------------------------------

        const result = await removeClientMedia(
          clientPath,
          filename
        )

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          media: result,
        })
      } catch (error) {
        // --------------------------------------------
        // NOT FOUND
        // --------------------------------------------

        if (
          error?.message?.includes('não encontrada') ||
          error?.message?.includes('não encontrado')
        ) {
          res.status(404).json({
            success: false,
            error: error.message,
          })

          return
        }

        // --------------------------------------------
        // VALIDATION
        // --------------------------------------------

        if (
          error?.message?.includes('obrigatório') ||
          error?.message?.includes('inválido')
        ) {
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
          '[NEXO CMS] Erro ao remover mídia:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível remover a mídia.',
        })
      }
    }
  )
}

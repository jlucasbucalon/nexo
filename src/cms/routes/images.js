// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import fs from 'fs/promises'

import path from 'path'

import {
  listClientImages,
  imageExists,
  removeClientImage,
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
// REGISTER IMAGE ROUTES
// --------------------------------------------------

export function registerImageRoutes(app, clientRoot) {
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
  // LIST IMAGES
  // ==================================================

  app.get(
    '/api/cms/clients/:username/assets/images',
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

        const images = await listClientImages(clientPath)

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          images,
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
          '[NEXO CMS] Erro ao listar imagens:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível listar as imagens.',
        })
      }
    }
  )

  // ==================================================
  // UPLOAD IMAGE
  // ==================================================

  app.post(
    '/api/cms/clients/:username/assets/images',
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
            error: 'O conteúdo da imagem é obrigatório.',
          })

          return
        }

        // --------------------------------------------
        // RESOLVE DIRECTORY
        // --------------------------------------------

        const imagesDirectory = path.join(
          clientPath,
          'constant',
          'images'
        )

        await fs.mkdir(imagesDirectory, {
          recursive: true,
        })

        // --------------------------------------------
        // CHECK EXISTS
        // --------------------------------------------

        if (await imageExists(clientPath, filename)) {
          res.status(409).json({
            success: false,
            error: 'Uma imagem com esse nome já existe.',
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
              throw new Error('Formato de imagem inválido.')
            }

            const metadata = content.slice(0, separator)

            if (!metadata.includes(';base64')) {
              throw new Error(
                'A imagem deve utilizar conteúdo base64.'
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
            error: error.message || 'Imagem inválida.',
          })

          return
        }

        // --------------------------------------------
        // VALIDATE BUFFER
        // --------------------------------------------

        if (!buffer.length) {
          res.status(400).json({
            success: false,
            error: 'A imagem está vazia.',
          })

          return
        }

        // --------------------------------------------
        // SAVE
        // --------------------------------------------

        const imagePath = path.join(
          imagesDirectory,
          filename
        )

        await fs.writeFile(imagePath, buffer)

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.status(201).json({
          success: true,
          image: {
            filename,
            path: `/${username}/constant/images/${filename}`,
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
          '[NEXO CMS] Erro ao enviar imagem:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível salvar a imagem.',
        })
      }
    }
  )

  // ==================================================
  // DELETE IMAGE
  // ==================================================

  app.delete(
    '/api/cms/clients/:username/assets/images/:filename',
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

        const result = await removeClientImage(
          clientPath,
          filename
        )

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          image: result,
        })
      } catch (error) {
        // --------------------------------------------
        // NOT FOUND
        // --------------------------------------------

        if (error?.message?.includes('não encontrada')) {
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
          '[NEXO CMS] Erro ao remover imagem:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível remover a imagem.',
        })
      }
    }
  )
}

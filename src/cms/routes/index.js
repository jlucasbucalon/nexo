// ==================================================
// NEXO CMS
// CMS ROUTES
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import fs from 'fs/promises'

import {
  resolveClientRoot,
  validateClientUsername,
} from '../client/index.js'

import { readClientConfig } from '../config/index.js'

import { getRequestSession } from '../auth/index.js'

import { registerConfigRoutes } from './config.js'
import { registerPageRoutes } from './pages.js'
import { registerImageRoutes } from './images.js'
import { registerIconRoutes } from './icons.js'
import { registerMediaRoutes } from './media.js'
import { registerLinksRoutes } from './links.js'

import { registerUserRoutes } from './user.js'

// ==================================================
// REGISTER CMS ROUTES
// ==================================================

export function registerCmsRoutes(app, clientRoot) {
  // ----------------------------------------------
  // VALIDATE APP
  // ----------------------------------------------

  if (!app || typeof app.get !== 'function') {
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
  // LIST CLIENTS
  // ==================================================

  app.get('/api/cms/clients', async (req, res) => {
    try {
      // --------------------------------------------
      // READ DIRECTORY
      // --------------------------------------------

      const entries = await fs.readdir(clientRoot, {
        withFileTypes: true,
      })

      // --------------------------------------------
      // FILTER CLIENT DIRECTORIES
      // --------------------------------------------

      const clients = entries
        .filter(
          (entry) =>
            entry.isDirectory() &&
            entry.name.startsWith('@')
        )
        .map((entry) => {
          const username = entry.name.slice(1)

          const validation =
            validateClientUsername(username)

          if (!validation.valid) {
            return null
          }

          return {
            username: validation.value,
            name: entry.name,
            path: `/${entry.name}`,
          }
        })
        .filter(Boolean)

      // --------------------------------------------
      // RESPONSE
      // --------------------------------------------

      res.json({
        success: true,
        clients,
      })
    } catch (error) {
      // --------------------------------------------
      // INTERNAL ERROR
      // --------------------------------------------

      console.error(
        '[NEXO CMS] Erro ao listar clientes:',
        error
      )

      res.status(500).json({
        success: false,
        error: 'Não foi possível listar os clientes.',
      })
    }
  })

  // ==================================================
  // GET CLIENT
  // ==================================================

  app.get(
    '/api/cms/clients/:username',
    async (req, res) => {
      try {
        // --------------------------------------------
        // VALIDATE USERNAME
        // --------------------------------------------

        const validation = validateClientUsername(
          req.params.username
        )

        if (!validation.valid) {
          res.status(400).json({
            success: false,
            error: validation.error,
          })

          return
        }

        const username = validation.value

        // --------------------------------------------
        // AUTHORIZATION
        // --------------------------------------------

        const session = getRequestSession(req)

        if (!session) {
          res.status(401).json({
            success: false,
            error: 'Usuário não autenticado.',
          })

          return
        }

        // --------------------------------------------
        // PROFILE OWNERSHIP
        // --------------------------------------------

        if (session.username !== username) {
          res.status(403).json({
            success: false,
            error:
              'Você não tem permissão para acessar este perfil.',
          })

          return
        }

        // --------------------------------------------
        // RESOLVE CLIENT
        // --------------------------------------------

        const clientRootPath = resolveClientRoot(
          clientRoot,
          username
        )

        const clientName = `@${username}`

        // --------------------------------------------
        // READ CONFIG
        // --------------------------------------------

        const config =
          await readClientConfig(clientRootPath)

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,

          client: {
            username,
            name: clientName,
            path: `/${clientName}`,
          },

          config,
        })
      } catch (error) {
        // --------------------------------------------
        // LOG
        // --------------------------------------------

        console.error(
          '[NEXO CMS] Erro ao carregar cliente:',
          error
        )

        // --------------------------------------------
        // NOT FOUND
        // --------------------------------------------

        if (
          error?.code === 'ENOENT' ||
          error?.message?.includes('não encontrado')
        ) {
          res.status(404).json({
            success: false,
            error: 'Cliente não encontrado.',
          })

          return
        }

        // --------------------------------------------
        // VALIDATION ERROR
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

        res.status(500).json({
          success: false,
          error: 'Não foi possível carregar o cliente.',
        })
      }
    }
  )

  // ==================================================
  // CMS CONFIG
  // ==================================================

  registerConfigRoutes(app, clientRoot)

  // ==================================================
  // CMS PAGES
  // ==================================================

  registerPageRoutes(app, clientRoot)

  // ==================================================
  // CMS IMAGES
  // ==================================================

  registerImageRoutes(app, clientRoot)

  // ==================================================
  // CMS ICONS
  // ==================================================

  registerIconRoutes(app, clientRoot)

  // ==================================================
  // CMS MEDIA
  // ==================================================

  registerMediaRoutes(app, clientRoot)

  // ==================================================
  // CMS LINKS
  // ==================================================

  registerLinksRoutes(app, clientRoot)

  // ==================================================
  // USER CMS
  // ==================================================

  registerUserRoutes(app, clientRoot)
}

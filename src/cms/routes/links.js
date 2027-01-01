// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import {
  readClientLinks,
  readClientLink,
  writeClientLinks,
  writeClientLink,
  updateClientLink,
  removeClientLink,
} from '../links/index.js'

import {
  resolveClientRoot,
  validateClientUsername,
} from '../client/index.js'

import { getRequestSession } from '../auth/index.js'

// --------------------------------------------------
// REGISTER LINKS ROUTES
// --------------------------------------------------

export function registerLinksRoutes(router, clientRoot) {
  // ------------------------------------------------
  // AUTHORIZATION
  // ------------------------------------------------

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

  // ------------------------------------------------
  // READ ALL LINKS
  // ------------------------------------------------

  router.get(
    '/api/cms/clients/:username/links',
    async (req, res) => {
      try {
        const username = authorizeUser(req, res)

        if (!username) {
          return
        }

        const root = resolveClientRoot(clientRoot, username)

        const links = await readClientLinks(root)

        res.json({
          success: true,
          links,
        })
      } catch (error) {
        console.error(
          '[NEXO CMS] Erro ao ler links:',
          error
        )

        res.status(500).json({
          success: false,
          error:
            error.message || 'Erro interno ao ler links.',
        })
      }
    }
  )

  // ------------------------------------------------
  // READ SINGLE LINK
  // ------------------------------------------------

  router.get(
    '/api/cms/clients/:username/links/:linkId',
    async (req, res) => {
      try {
        const username = authorizeUser(req, res)

        if (!username) {
          return
        }

        const root = resolveClientRoot(clientRoot, username)

        const link = await readClientLink(
          root,
          req.params.linkId
        )

        res.json({
          success: true,
          link,
        })
      } catch (error) {
        const status = error.message?.includes(
          'não foi encontrado'
        )
          ? 404
          : 400

        res.status(status).json({
          success: false,
          error:
            error.message || 'Não foi possível ler o link.',
        })
      }
    }
  )

  // ------------------------------------------------
  // WRITE ALL LINKS
  // ------------------------------------------------

  router.put(
    '/api/cms/clients/:username/links',
    async (req, res) => {
      try {
        const username = authorizeUser(req, res)

        if (!username) {
          return
        }

        const root = resolveClientRoot(clientRoot, username)

        const links = await writeClientLinks(
          root,
          req.body?.links
        )

        res.json({
          success: true,
          links,
        })
      } catch (error) {
        res.status(400).json({
          success: false,
          error:
            error.message ||
            'Não foi possível salvar os links.',
        })
      }
    }
  )

  // ------------------------------------------------
  // CREATE LINK
  // ------------------------------------------------

  router.post(
    '/api/cms/clients/:username/links',
    async (req, res) => {
      try {
        const username = authorizeUser(req, res)

        if (!username) {
          return
        }

        const root = resolveClientRoot(clientRoot, username)

        const link = await writeClientLink(root, req.body)

        res.status(201).json({
          success: true,
          link,
        })
      } catch (error) {
        const status = error.message?.includes('já existe')
          ? 409
          : 400

        res.status(status).json({
          success: false,
          error:
            error.message ||
            'Não foi possível criar o link.',
        })
      }
    }
  )

  // ------------------------------------------------
  // UPDATE LINK
  // ------------------------------------------------

  router.put(
    '/api/cms/clients/:username/links/:linkId',
    async (req, res) => {
      try {
        const username = authorizeUser(req, res)

        if (!username) {
          return
        }

        const root = resolveClientRoot(clientRoot, username)

        const link = await updateClientLink(
          root,
          req.params.linkId,
          req.body
        )

        res.json({
          success: true,
          link,
        })
      } catch (error) {
        const status = error.message?.includes(
          'não foi encontrado'
        )
          ? 404
          : 400

        res.status(status).json({
          success: false,
          error:
            error.message ||
            'Não foi possível atualizar o link.',
        })
      }
    }
  )

  // ------------------------------------------------
  // REMOVE LINK
  // ------------------------------------------------

  router.delete(
    '/api/cms/clients/:username/links/:linkId',
    async (req, res) => {
      try {
        const username = authorizeUser(req, res)

        if (!username) {
          return
        }

        const root = resolveClientRoot(clientRoot, username)

        const result = await removeClientLink(
          root,
          req.params.linkId
        )

        res.json({
          success: true,
          ...result,
        })
      } catch (error) {
        const status = error.message?.includes(
          'não foi encontrado'
        )
          ? 404
          : 400

        res.status(status).json({
          success: false,
          error:
            error.message ||
            'Não foi possível remover o link.',
        })
      }
    }
  )
}

// ==================================================
// NEXO USER
// USER ROUTES
// LINKS
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import {
  getAuthenticatedUser,
  resolveUserClient,
  sendAuthenticationError,
  sendClientNotFoundError,
} from './helpers.js'

import {
  readClientLinks,
  readClientLink,
  writeClientLink,
  updateClientLink,
  removeClientLink,
} from '../../links/index.js'

// ==================================================
// VALIDATION
// ==================================================

// --------------------------------------------------
// VALIDATE LINK
// --------------------------------------------------

function validateLinkData(data, { partial = false } = {}) {
  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    return {
      valid: false,
      error: 'Os dados do link são inválidos.',
    }
  }

  // ----------------------------------------------
  // TITLE
  // ----------------------------------------------

  if (!partial || data.title !== undefined) {
    if (
      typeof data.title !== 'string' ||
      !data.title.trim()
    ) {
      return {
        valid: false,
        error: 'O título do link é obrigatório.',
      }
    }

    if (data.title.trim().length > 120) {
      return {
        valid: false,
        error:
          'O título do link deve ter no máximo 120 caracteres.',
      }
    }
  }

  // ----------------------------------------------
  // URL
  // ----------------------------------------------

  if (!partial || data.url !== undefined) {
    if (typeof data.url !== 'string' || !data.url.trim()) {
      return {
        valid: false,
        error: 'A URL do link é obrigatória.',
      }
    }

    if (data.url.trim().length > 2048) {
      return {
        valid: false,
        error: 'A URL do link é muito longa.',
      }
    }
  }

  // ----------------------------------------------
  // ACTIVE
  // ----------------------------------------------

  if (
    data.active !== undefined &&
    typeof data.active !== 'boolean'
  ) {
    return {
      valid: false,
      error: 'O estado do link deve ser booleano.',
    }
  }

  // ----------------------------------------------
  // ORDER
  // ----------------------------------------------

  if (
    data.order !== undefined &&
    (typeof data.order !== 'number' ||
      !Number.isFinite(data.order))
  ) {
    return {
      valid: false,
      error: 'A ordem do link deve ser numérica.',
    }
  }

  // ----------------------------------------------
  // VALID
  // ----------------------------------------------

  return {
    valid: true,
  }
}

// ==================================================
// ROUTES
// ==================================================

// ==================================================
// REGISTER LINKS ROUTES
// ==================================================

// --------------------------------------------------
// REGISTER LINKS ROUTES
// --------------------------------------------------

export function registerLinksRoutes(app, clientRoot) {
  // ==================================================
  // GET LINKS
  // ==================================================

  app.get('/api/user/links', async (req, res) => {
    try {
      // ------------------------------------------
      // AUTHENTICATION
      // ------------------------------------------

      const auth = await getAuthenticatedUser(req)

      if (!auth.authenticated || !auth.user) {
        return sendAuthenticationError(res)
      }

      // ------------------------------------------
      // CLIENT
      // ------------------------------------------

      const clientPath = resolveUserClient(
        clientRoot,
        auth.user
      )

      // ------------------------------------------
      // LINKS
      // ------------------------------------------

      let links

      try {
        links = await readClientLinks(clientPath)
      } catch (error) {
        if (error?.code === 'ENOENT') {
          return sendClientNotFoundError(res)
        }

        throw error
      }

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      return res.json({
        success: true,
        links,
      })
    } catch (error) {
      console.error('[USER LINKS GET]', error)

      return res.status(500).json({
        success: false,
        error: 'Não foi possível carregar os links.',
      })
    }
  })

  // ==================================================
  // GET LINK
  // ==================================================

  app.get('/api/user/links/:id', async (req, res) => {
    try {
      // ------------------------------------------
      // AUTHENTICATION
      // ------------------------------------------

      const auth = await getAuthenticatedUser(req)

      if (!auth.authenticated || !auth.user) {
        return sendAuthenticationError(res)
      }

      // ------------------------------------------
      // CLIENT
      // ------------------------------------------

      const clientPath = resolveUserClient(
        clientRoot,
        auth.user
      )

      // ------------------------------------------
      // LINK
      // ------------------------------------------

      let link

      try {
        link = await readClientLink(
          clientPath,
          req.params.id
        )
      } catch (error) {
        if (error?.code === 'ENOENT') {
          return sendClientNotFoundError(res)
        }

        throw error
      }

      // ------------------------------------------
      // NOT FOUND
      // ------------------------------------------

      if (!link) {
        return res.status(404).json({
          success: false,
          error: 'Link não encontrado.',
        })
      }

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      return res.json({
        success: true,
        link,
      })
    } catch (error) {
      console.error('[USER LINK GET]', error)

      return res.status(500).json({
        success: false,
        error: 'Não foi possível carregar o link.',
      })
    }
  })

  // ==================================================
  // CREATE LINK
  // ==================================================

  app.post('/api/user/links', async (req, res) => {
    try {
      // ------------------------------------------
      // AUTHENTICATION
      // ------------------------------------------

      const auth = await getAuthenticatedUser(req)

      if (!auth.authenticated || !auth.user) {
        return sendAuthenticationError(res)
      }

      // ------------------------------------------
      // BODY
      // ------------------------------------------

      const data = req.body || {}

      // ------------------------------------------
      // VALIDATE
      // ------------------------------------------

      const validation = validateLinkData(data)

      if (!validation.valid) {
        return res.status(400).json({
          success: false,
          error: validation.error,
        })
      }

      // ------------------------------------------
      // CLIENT
      // ------------------------------------------

      const clientPath = resolveUserClient(
        clientRoot,
        auth.user
      )

      // ------------------------------------------
      // CREATE
      // ------------------------------------------

      const link = await writeClientLink(clientPath, data)

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      return res.status(201).json({
        success: true,
        link,
      })
    } catch (error) {
      console.error('[USER LINK POST]', error)

      if (error?.code === 'ENOENT') {
        return sendClientNotFoundError(res)
      }

      return res.status(500).json({
        success: false,
        error:
          error?.message ||
          'Não foi possível criar o link.',
      })
    }
  })

  // ==================================================
  // UPDATE LINK
  // ==================================================

  app.put('/api/user/links/:id', async (req, res) => {
    try {
      // ------------------------------------------
      // AUTHENTICATION
      // ------------------------------------------

      const auth = await getAuthenticatedUser(req)

      if (!auth.authenticated || !auth.user) {
        return sendAuthenticationError(res)
      }

      // ------------------------------------------
      // BODY
      // ------------------------------------------

      const data = req.body || {}

      // ------------------------------------------
      // VALIDATE
      // ------------------------------------------

      const validation = validateLinkData(data, {
        partial: true,
      })

      if (!validation.valid) {
        return res.status(400).json({
          success: false,
          error: validation.error,
        })
      }

      // ------------------------------------------
      // CLIENT
      // ------------------------------------------

      const clientPath = resolveUserClient(
        clientRoot,
        auth.user
      )

      // ------------------------------------------
      // UPDATE
      // ------------------------------------------

      let link

      try {
        link = await updateClientLink(
          clientPath,
          req.params.id,
          data
        )
      } catch (error) {
        if (error?.code === 'ENOENT') {
          return sendClientNotFoundError(res)
        }

        throw error
      }

      // ------------------------------------------
      // NOT FOUND
      // ------------------------------------------

      if (!link) {
        return res.status(404).json({
          success: false,
          error: 'Link não encontrado.',
        })
      }

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      return res.json({
        success: true,
        link,
      })
    } catch (error) {
      console.error('[USER LINK PUT]', error)

      return res.status(500).json({
        success: false,
        error:
          error?.message ||
          'Não foi possível atualizar o link.',
      })
    }
  })

  // ==================================================
  // DELETE LINK
  // ==================================================

  app.delete('/api/user/links/:id', async (req, res) => {
    try {
      // ------------------------------------------
      // AUTHENTICATION
      // ------------------------------------------

      const auth = await getAuthenticatedUser(req)

      if (!auth.authenticated || !auth.user) {
        return sendAuthenticationError(res)
      }

      // ------------------------------------------
      // CLIENT
      // ------------------------------------------

      const clientPath = resolveUserClient(
        clientRoot,
        auth.user
      )

      // ------------------------------------------
      // DELETE
      // ------------------------------------------

      let removed

      try {
        removed = await removeClientLink(
          clientPath,
          req.params.id
        )
      } catch (error) {
        if (error?.code === 'ENOENT') {
          return sendClientNotFoundError(res)
        }

        throw error
      }

      // ------------------------------------------
      // NOT FOUND
      // ------------------------------------------

      if (!removed) {
        return res.status(404).json({
          success: false,
          error: 'Link não encontrado.',
        })
      }

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      return res.json({
        success: true,
        link: removed,
      })
    } catch (error) {
      console.error('[USER LINK DELETE]', error)

      return res.status(500).json({
        success: false,
        error:
          error?.message ||
          'Não foi possível remover o link.',
      })
    }
  })
}

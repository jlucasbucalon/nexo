// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import {
  readClientPages,
  writeClientPages,
} from '../pages/index.js'

import {
  resolveClientRoot,
  validateClientUsername,
} from '../client/index.js'

import { getRequestSession } from '../auth/index.js'

// --------------------------------------------------
// REGISTER PAGE ROUTES
// --------------------------------------------------

export function registerPageRoutes(app, clientRoot) {
  // ------------------------------------------------
  // VALIDATE APP
  // ------------------------------------------------

  if (
    !app ||
    typeof app.get !== 'function' ||
    typeof app.put !== 'function'
  ) {
    throw new Error('A aplicação Express é obrigatória.')
  }

  // ------------------------------------------------
  // VALIDATE CLIENT ROOT
  // ------------------------------------------------

  if (
    typeof clientRoot !== 'string' ||
    !clientRoot.trim()
  ) {
    throw new Error(
      'O diretório dos clientes é obrigatório.'
    )
  }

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

  // ==================================================
  // GET PAGES
  // ==================================================

  app.get(
    '/api/cms/clients/:username/pages',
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

        const pages = await readClientPages(clientPath)

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,

          pages,
        })
      } catch (error) {
        // --------------------------------------------
        // NOT FOUND
        // --------------------------------------------

        if (
          error?.code === 'ENOENT' ||
          error?.message?.includes('não encontrado')
        ) {
          res.status(404).json({
            success: false,

            error: 'Páginas do cliente não encontradas.',
          })

          return
        }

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
        // INVALID JSON
        // --------------------------------------------

        if (error?.message?.includes('JSON inválido')) {
          res.status(422).json({
            success: false,

            error: error.message,
          })

          return
        }

        // --------------------------------------------
        // INTERNAL ERROR
        // --------------------------------------------

        console.error(
          '[NEXO CMS] Erro ao ler páginas:',
          error
        )

        res.status(500).json({
          success: false,

          error: 'Não foi possível carregar as páginas.',
        })
      }
    }
  )

  // ==================================================
  // UPDATE PAGES
  // ==================================================

  app.put(
    '/api/cms/clients/:username/pages',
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
        // VALIDATE BODY
        // --------------------------------------------

        const pages = req.body?.pages

        if (!Array.isArray(pages)) {
          res.status(400).json({
            success: false,

            error:
              'As páginas devem ser informadas como uma lista.',
          })

          return
        }

        // --------------------------------------------
        // SAVE
        // --------------------------------------------

        const savedPages = await writeClientPages(
          clientPath,
          pages
        )

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,

          pages: savedPages,
        })
      } catch (error) {
        // --------------------------------------------
        // NOT FOUND
        // --------------------------------------------

        if (
          error?.code === 'ENOENT' ||
          error?.message?.includes('não encontrado')
        ) {
          res.status(404).json({
            success: false,

            error:
              'Cliente ou configuração não encontrada.',
          })

          return
        }

        // --------------------------------------------
        // VALIDATION
        // --------------------------------------------

        if (
          error?.message?.includes('obrigatório') ||
          error?.message?.includes('deve ser') ||
          error?.message?.includes('pode conter') ||
          error?.message?.includes('não possui') ||
          error?.message?.includes('é inválida') ||
          error?.message?.includes('está duplicada')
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
          '[NEXO CMS] Erro ao salvar páginas:',
          error
        )

        res.status(500).json({
          success: false,

          error: 'Não foi possível salvar as páginas.',
        })
      }
    }
  )
}

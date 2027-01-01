// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import {
  readClientConfig,
  writeClientConfig,
} from '../config/index.js'

import {
  resolveClientRoot,
  validateClientUsername,
} from '../client/index.js'

import { getRequestSession } from '../auth/index.js'

// --------------------------------------------------
// REGISTER CONFIG ROUTES
// --------------------------------------------------

export function registerConfigRoutes(app, clientRoot) {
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
    // OWNERSHIP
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
  // GET CONFIG
  // ==================================================

  app.get(
    '/api/cms/clients/:username/config',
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

        const config = await readClientConfig(clientPath)

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,

          config,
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
              'Configuração do cliente não encontrada.',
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
          '[NEXO CMS] Erro ao ler configuração:',
          error
        )

        res.status(500).json({
          success: false,

          error:
            'Não foi possível carregar a configuração.',
        })
      }
    }
  )

  // ==================================================
  // UPDATE CONFIG
  // ==================================================

  app.put(
    '/api/cms/clients/:username/config',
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

        const config = req.body

        if (
          !config ||
          typeof config !== 'object' ||
          Array.isArray(config)
        ) {
          res.status(400).json({
            success: false,

            error:
              'A configuração deve ser um objeto JSON.',
          })

          return
        }

        // --------------------------------------------
        // SAVE
        // --------------------------------------------

        const savedConfig = await writeClientConfig(
          clientPath,
          config
        )

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,

          config: savedConfig,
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
          '[NEXO CMS] Erro ao salvar configuração:',
          error
        )

        res.status(500).json({
          success: false,

          error: 'Não foi possível salvar a configuração.',
        })
      }
    }
  )
}

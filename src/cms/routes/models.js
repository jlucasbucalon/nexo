// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import {
  resolveClientRoot,
  validateClientUsername,
} from '../client/index.js'

import {
  readClientModels,
  readClientModel,
  writeClientModels,
  writeClientModel,
  removeClientModel,
} from '../models/index.js'

import { getRequestSession } from '../auth/index.js'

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
// REGISTER MODEL ROUTES
// --------------------------------------------------

export function registerModelRoutes(app, clientRoot) {
  // ----------------------------------------------
  // VALIDATE APP
  // ----------------------------------------------

  if (
    !app ||
    typeof app.get !== 'function' ||
    typeof app.put !== 'function' ||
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
  // LIST MODELS
  // ==================================================

  app.get(
    '/api/cms/clients/:username/models',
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

        const models = await readClientModels(clientPath)

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          models,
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
            error: error.message,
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
          '[NEXO CMS] Erro ao listar modelos:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível listar os modelos.',
        })
      }
    }
  )

  // ==================================================
  // REPLACE ALL MODELS
  // ==================================================

  app.put(
    '/api/cms/clients/:username/models',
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
        // MODELS
        // --------------------------------------------

        const models = req.body?.models

        if (
          !models ||
          typeof models !== 'object' ||
          Array.isArray(models)
        ) {
          res.status(400).json({
            success: false,
            error:
              'Os modelos devem ser informados como um objeto.',
          })

          return
        }

        // --------------------------------------------
        // WRITE
        // --------------------------------------------

        const savedModels = await writeClientModels(
          clientPath,
          models
        )

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          models: savedModels,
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
          error?.message?.includes('objeto')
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
          '[NEXO CMS] Erro ao salvar modelos:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível salvar os modelos.',
        })
      }
    }
  )

  // ==================================================
  // READ SINGLE MODEL
  // ==================================================

  app.get(
    '/api/cms/clients/:username/models/:modelName',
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

        const model = await readClientModel(
          clientPath,
          req.params.modelName
        )

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          name: req.params.modelName,
          model,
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
        // NOT FOUND
        // --------------------------------------------

        res.status(404).json({
          success: false,
          error: error.message,
        })
      }
    }
  )

  // ==================================================
  // CREATE / UPDATE MODEL
  // ==================================================

  app.put(
    '/api/cms/clients/:username/models/:modelName',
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
        // WRITE
        // --------------------------------------------

        const model = await writeClientModel(
          clientPath,
          req.params.modelName,
          req.body?.model
        )

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          name: req.params.modelName,
          model,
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
          '[NEXO CMS] Erro ao salvar modelo:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível salvar o modelo.',
        })
      }
    }
  )

  // ==================================================
  // DELETE MODEL
  // ==================================================

  app.delete(
    '/api/cms/clients/:username/models/:modelName',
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
        // REMOVE
        // --------------------------------------------

        const result = await removeClientModel(
          clientPath,
          req.params.modelName
        )

        // --------------------------------------------
        // RESPONSE
        // --------------------------------------------

        res.json({
          success: true,
          ...result,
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
        // INTERNAL ERROR
        // --------------------------------------------

        console.error(
          '[NEXO CMS] Erro ao remover modelo:',
          error
        )

        res.status(500).json({
          success: false,
          error: 'Não foi possível remover o modelo.',
        })
      }
    }
  )
}

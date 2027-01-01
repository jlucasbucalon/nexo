// ==================================================
// NEXO USER
// USER ROUTES
// APPEARANCE
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import {
  readClientConfig,
  writeClientConfig,
} from '../../config/index.js'

import {
  getAuthenticatedUser,
  resolveUserClient,
} from './helpers.js'

// ==================================================
// DEFAULT APPEARANCE
// ==================================================

// --------------------------------------------------
// CREATE DEFAULT APPEARANCE
// --------------------------------------------------

export function createDefaultAppearance(config) {
  return {
    // ----------------------------------------------
    // HEADER
    // ----------------------------------------------

    header:
      config?.header &&
      typeof config.header === 'object' &&
      !Array.isArray(config.header)
        ? structuredClone(config.header)
        : {
            style: 'default',
            settings: {},
          },

    // ----------------------------------------------
    // MENU
    // ----------------------------------------------

    menu:
      config?.menu &&
      typeof config.menu === 'object' &&
      !Array.isArray(config.menu)
        ? structuredClone(config.menu)
        : {
            style: 'default',
            settings: {},
          },

    // ----------------------------------------------
    // HOME
    // ----------------------------------------------

    home:
      config?.home &&
      typeof config.home === 'object' &&
      !Array.isArray(config.home)
        ? {
            style:
              typeof config.home.style === 'string'
                ? config.home.style
                : 'default',

            settings:
              config.home.settings &&
              typeof config.home.settings === 'object' &&
              !Array.isArray(config.home.settings)
                ? structuredClone(config.home.settings)
                : {},
          }
        : {
            style: 'default',
            settings: {},
          },

    // ----------------------------------------------
    // FOOTER
    // ----------------------------------------------

    footer:
      config?.footer &&
      typeof config.footer === 'object' &&
      !Array.isArray(config.footer)
        ? structuredClone(config.footer)
        : {
            style: 'default',
            settings: {},
          },
  }
}

// ==================================================
// DEFAULT MODELS
// ==================================================

// --------------------------------------------------
// CREATE DEFAULT MODELS
// --------------------------------------------------

export function createDefaultModels(config) {
  const models =
    config?.models &&
    typeof config.models === 'object' &&
    !Array.isArray(config.models)
      ? structuredClone(config.models)
      : {}

  // ----------------------------------------------
  // BACKGROUND MODEL
  // ----------------------------------------------

  if (
    !models.background ||
    typeof models.background !== 'object' ||
    Array.isArray(models.background)
  ) {
    // --------------------------------------------
    // LEGACY BACKGROUND COMPATIBILITY
    // --------------------------------------------

    if (
      config?.background &&
      typeof config.background === 'object' &&
      !Array.isArray(config.background)
    ) {
      const legacyStyle =
        typeof config.background.style === 'string'
          ? config.background.style
          : 'default'

      let component = 'background-color'

      if (legacyStyle === 'gradient') {
        component = 'background-gradient'
      }

      if (legacyStyle === 'image') {
        component = 'background-image'
      }

      models.background = {
        component,

        appearance:
          config.background.settings &&
          typeof config.background.settings === 'object' &&
          !Array.isArray(config.background.settings)
            ? structuredClone(config.background.settings)
            : {},
      }
    } else {
      // ------------------------------------------
      // DEFAULT BACKGROUND
      // ------------------------------------------

      models.background = {
        component: 'background-color',
        appearance: {},
      }
    }
  } else {
    // --------------------------------------------
    // NORMALIZE BACKGROUND MODEL
    // --------------------------------------------

    const background = models.background

    models.background = {
      component:
        typeof background.component === 'string' &&
        background.component.trim()
          ? background.component.trim()
          : 'background-color',

      appearance:
        background.appearance &&
        typeof background.appearance === 'object' &&
        !Array.isArray(background.appearance)
          ? structuredClone(background.appearance)
          : {},
    }
  }

  return models
}

// ==================================================
// UPDATE APPEARANCE
// ==================================================

// --------------------------------------------------
// APPLY APPEARANCE
// --------------------------------------------------

export function updateConfigAppearance(config, appearance) {
  const nextConfig = structuredClone(config)

  const current = createDefaultAppearance(nextConfig)

  // ----------------------------------------------
  // HEADER
  // ----------------------------------------------

  if (
    appearance.header &&
    typeof appearance.header === 'object' &&
    !Array.isArray(appearance.header)
  ) {
    current.header = structuredClone(appearance.header)
  }

  // ----------------------------------------------
  // MENU
  // ----------------------------------------------

  if (
    appearance.menu &&
    typeof appearance.menu === 'object' &&
    !Array.isArray(appearance.menu)
  ) {
    current.menu = structuredClone(appearance.menu)
  }

  // ----------------------------------------------
  // HOME
  // ----------------------------------------------

  if (
    appearance.home &&
    typeof appearance.home === 'object' &&
    !Array.isArray(appearance.home)
  ) {
    current.home = {
      style:
        typeof appearance.home.style === 'string'
          ? appearance.home.style
          : current.home.style,

      settings:
        appearance.home.settings &&
        typeof appearance.home.settings === 'object' &&
        !Array.isArray(appearance.home.settings)
          ? structuredClone(appearance.home.settings)
          : current.home.settings,
    }
  }

  // ----------------------------------------------
  // FOOTER
  // ----------------------------------------------

  if (
    appearance.footer &&
    typeof appearance.footer === 'object' &&
    !Array.isArray(appearance.footer)
  ) {
    current.footer = structuredClone(appearance.footer)
  }

  // ----------------------------------------------
  // SAVE COMPONENTS
  // ----------------------------------------------

  nextConfig.header = current.header

  nextConfig.menu = current.menu

  // Preserve home.links.

  nextConfig.home = {
    ...(nextConfig.home &&
    typeof nextConfig.home === 'object' &&
    !Array.isArray(nextConfig.home)
      ? nextConfig.home
      : {}),

    style: current.home.style,

    settings: current.home.settings,
  }

  nextConfig.footer = current.footer

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return nextConfig
}

// ==================================================
// UPDATE MODELS
// ==================================================

// --------------------------------------------------
// VALIDATE BACKGROUND MODEL
// --------------------------------------------------

function validateBackgroundModel(background) {
  if (
    !background ||
    typeof background !== 'object' ||
    Array.isArray(background)
  ) {
    return {
      valid: false,
      error: 'O modelo de fundo deve ser um objeto.',
    }
  }

  if (
    typeof background.component !== 'string' ||
    !background.component.trim()
  ) {
    return {
      valid: false,
      error: 'O componente do fundo é obrigatório.',
    }
  }

  if (
    background.appearance !== undefined &&
    (!background.appearance ||
      typeof background.appearance !== 'object' ||
      Array.isArray(background.appearance))
  ) {
    return {
      valid: false,
      error: 'A aparência do fundo deve ser um objeto.',
    }
  }

  return {
    valid: true,
  }
}

// --------------------------------------------------
// UPDATE CONFIG MODELS
// --------------------------------------------------

export function updateConfigModels(config, models) {
  const nextConfig = structuredClone(config)

  const current = createDefaultModels(nextConfig)

  // ----------------------------------------------
  // MODELS
  // ----------------------------------------------

  if (
    models &&
    typeof models === 'object' &&
    !Array.isArray(models)
  ) {
    // --------------------------------------------
    // BACKGROUND
    // --------------------------------------------

    if (models.background !== undefined) {
      const validation = validateBackgroundModel(
        models.background
      )

      if (!validation.valid) {
        throw new Error(validation.error)
      }

      current.background = {
        component: models.background.component.trim(),

        appearance:
          models.background.appearance &&
          typeof models.background.appearance ===
            'object' &&
          !Array.isArray(models.background.appearance)
            ? structuredClone(models.background.appearance)
            : {},
      }
    }
  }

  // ----------------------------------------------
  // SAVE MODELS
  // ----------------------------------------------

  nextConfig.models = current

  // ----------------------------------------------
  // REMOVE LEGACY BACKGROUND
  // ----------------------------------------------

  delete nextConfig.background

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return nextConfig
}

// ==================================================
// VALIDATION
// ==================================================

// --------------------------------------------------
// VALIDATE APPEARANCE
// --------------------------------------------------

function validateAppearance(appearance) {
  if (
    !appearance ||
    typeof appearance !== 'object' ||
    Array.isArray(appearance)
  ) {
    return {
      valid: false,
      error: 'A aparência deve ser um objeto.',
    }
  }

  return {
    valid: true,
  }
}

// --------------------------------------------------
// VALIDATE MODELS
// --------------------------------------------------

function validateModels(models) {
  if (models === undefined) {
    return {
      valid: true,
    }
  }

  if (
    !models ||
    typeof models !== 'object' ||
    Array.isArray(models)
  ) {
    return {
      valid: false,
      error: 'Os models devem ser um objeto.',
    }
  }

  if (models.background !== undefined) {
    return validateBackgroundModel(models.background)
  }

  return {
    valid: true,
  }
}

// ==================================================
// USER APPEARANCE ROUTES
// ==================================================

export function registerAppearanceRoutes(app, clientRoot) {
  // ==================================================
  // READ APPEARANCE
  // ==================================================

  app.get('/api/user/appearance', async (req, res) => {
    try {
      // ------------------------------------------
      // AUTHENTICATION
      // ------------------------------------------

      const result = await getAuthenticatedUser(req)

      if (!result.authenticated) {
        res.status(401).json({
          success: false,
          authenticated: false,
          error: 'Usuário não autenticado.',
        })

        return
      }

      // ------------------------------------------
      // CLIENT PATH
      // ------------------------------------------

      const clientPath = resolveUserClient(
        clientRoot,
        result.user
      )

      // ------------------------------------------
      // CONFIG
      // ------------------------------------------

      const config = await readClientConfig(clientPath)

      // ------------------------------------------
      // APPEARANCE
      // ------------------------------------------

      const appearance = createDefaultAppearance(config)

      // ------------------------------------------
      // MODELS
      // ------------------------------------------

      const models = createDefaultModels(config)

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      res.json({
        success: true,
        appearance,
        models,
      })
    } catch (error) {
      // ----------------------------------------
      // CLIENT NOT FOUND
      // ----------------------------------------

      if (error?.code === 'ENOENT') {
        res.status(404).json({
          success: false,
          error: 'Perfil do Nexo não encontrado.',
        })

        return
      }

      // ----------------------------------------
      // LOG
      // ----------------------------------------

      console.error(
        '[NEXO USER] Erro ao recuperar aparência:',
        error
      )

      // ----------------------------------------
      // INTERNAL ERROR
      // ----------------------------------------

      res.status(500).json({
        success: false,
        error: 'Erro interno ao recuperar aparência.',
      })
    }
  })

  // ==================================================
  // UPDATE APPEARANCE
  // ==================================================

  app.put('/api/user/appearance', async (req, res) => {
    try {
      // ------------------------------------------
      // AUTHENTICATION
      // ------------------------------------------

      const result = await getAuthenticatedUser(req)

      if (!result.authenticated) {
        res.status(401).json({
          success: false,
          authenticated: false,
          error: 'Usuário não autenticado.',
        })

        return
      }

      // ------------------------------------------
      // BODY
      // ------------------------------------------

      const body = req.body

      // ------------------------------------------
      // VALIDATE APPEARANCE
      // ------------------------------------------

      const appearanceValidation = validateAppearance(body)

      if (!appearanceValidation.valid) {
        res.status(400).json({
          success: false,
          error: appearanceValidation.error,
        })

        return
      }

      // ------------------------------------------
      // VALIDATE MODELS
      // ------------------------------------------

      const modelsValidation = validateModels(body.models)

      if (!modelsValidation.valid) {
        res.status(400).json({
          success: false,
          error: modelsValidation.error,
        })

        return
      }

      // ------------------------------------------
      // CLIENT PATH
      // ------------------------------------------

      const clientPath = resolveUserClient(
        clientRoot,
        result.user
      )

      // ------------------------------------------
      // READ CONFIG
      // ------------------------------------------

      const config = await readClientConfig(clientPath)

      // ------------------------------------------
      // UPDATE APPEARANCE
      // ------------------------------------------

      let nextConfig = updateConfigAppearance(config, body)

      // ------------------------------------------
      // UPDATE MODELS
      // ------------------------------------------

      nextConfig = updateConfigModels(
        nextConfig,
        body.models
      )

      // ------------------------------------------
      // SAVE CONFIG
      // ------------------------------------------

      await writeClientConfig(clientPath, nextConfig)

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      res.json({
        success: true,

        appearance: createDefaultAppearance(nextConfig),

        models: createDefaultModels(nextConfig),
      })
    } catch (error) {
      // ----------------------------------------
      // CLIENT NOT FOUND
      // ----------------------------------------

      if (error?.code === 'ENOENT') {
        res.status(404).json({
          success: false,
          error: 'Perfil do Nexo não encontrado.',
        })

        return
      }

      // ----------------------------------------
      // VALIDATION
      // ----------------------------------------

      if (
        error?.message?.includes('deve ser um objeto') ||
        error?.message?.includes('é obrigatório')
      ) {
        res.status(400).json({
          success: false,
          error: error.message,
        })

        return
      }

      // ----------------------------------------
      // LOG
      // ----------------------------------------

      console.error(
        '[NEXO USER] Erro ao atualizar aparência:',
        error
      )

      // ----------------------------------------
      // INTERNAL ERROR
      // ----------------------------------------

      res.status(500).json({
        success: false,
        error: 'Erro interno ao atualizar aparência.',
      })
    }
  })
}

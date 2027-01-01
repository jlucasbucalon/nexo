// ==================================================
// NEXO USER
// USER ROUTES
// OVERVIEW
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import fs from 'fs/promises'
import path from 'path'

import {
  getSessionId,
  updateSessionUsername,
} from '../../auth/index.js'

import { resolveClientRoot } from '../../client/index.js'

import {
  readClientConfig,
  writeClientConfig,
} from '../../config/index.js'

import {
  getAuthenticatedUser,
  resolveUserClient,
  serializeUser,
  validateUsername,
  validateProfileData,
  writeUsers,
  sendAuthenticationError,
  sendClientNotFoundError,
  cloneObject,
  isPlainObject,
} from './helpers.js'

// ==================================================
// META
// ==================================================

// ==================================================
// DEFAULT META
// ==================================================

// --------------------------------------------------
// CREATE DEFAULT META
// --------------------------------------------------

export function createDefaultMeta() {
  return {
    title: '',
    description: '',
    fiveicon: '',
    image: '',
    og: {
      type: 'website',
      url: '',
    },
    twitter: {
      card: 'summary_large_image',
    },
  }
}

// ==================================================
// VALIDATE META
// ==================================================

// --------------------------------------------------
// VALIDATE META
// --------------------------------------------------

export function validateMeta(meta) {
  if (meta === undefined) {
    return {
      valid: true,
    }
  }

  if (!isPlainObject(meta)) {
    return {
      valid: false,
      error: 'Os metadados devem ser um objeto.',
    }
  }

  const current = {
    ...createDefaultMeta(),
    ...meta,
  }

  // ----------------------------------------------
  // TITLE
  // ----------------------------------------------

  if (typeof current.title !== 'string') {
    return {
      valid: false,
      error: 'O título dos metadados deve ser um texto.',
    }
  }

  if (current.title.length > 160) {
    return {
      valid: false,
      error:
        'O título dos metadados deve ter no máximo 160 caracteres.',
    }
  }

  // ----------------------------------------------
  // DESCRIPTION
  // ----------------------------------------------

  if (typeof current.description !== 'string') {
    return {
      valid: false,
      error: 'A descrição dos metadados deve ser um texto.',
    }
  }

  if (current.description.length > 320) {
    return {
      valid: false,
      error:
        'A descrição dos metadados deve ter no máximo 320 caracteres.',
    }
  }

  // ----------------------------------------------
  // FAVICON
  // ----------------------------------------------

  if (typeof current.fiveicon !== 'string') {
    return {
      valid: false,
      error: 'O favicon deve ser um texto.',
    }
  }

  // ----------------------------------------------
  // IMAGE
  // ----------------------------------------------

  if (typeof current.image !== 'string') {
    return {
      valid: false,
      error: 'A imagem dos metadados deve ser um texto.',
    }
  }

  // ----------------------------------------------
  // OPEN GRAPH
  // ----------------------------------------------

  if (!isPlainObject(current.og)) {
    return {
      valid: false,
      error: 'As configurações Open Graph são inválidas.',
    }
  }

  if (typeof current.og.type !== 'string') {
    return {
      valid: false,
      error: 'O tipo Open Graph deve ser um texto.',
    }
  }

  if (typeof current.og.url !== 'string') {
    return {
      valid: false,
      error: 'A URL Open Graph deve ser um texto.',
    }
  }

  // ----------------------------------------------
  // TWITTER
  // ----------------------------------------------

  if (!isPlainObject(current.twitter)) {
    return {
      valid: false,
      error:
        'As configurações do Twitter Card são inválidas.',
    }
  }

  if (typeof current.twitter.card !== 'string') {
    return {
      valid: false,
      error: 'O Twitter Card deve ser um texto.',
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
// UPDATE META
// ==================================================

// --------------------------------------------------
// UPDATE CONFIG META
// --------------------------------------------------

export function updateConfigMeta(config, meta) {
  const currentMeta = isPlainObject(config.meta)
    ? config.meta
    : createDefaultMeta()

  const incomingMeta = isPlainObject(meta) ? meta : {}

  const currentOg = isPlainObject(currentMeta.og)
    ? currentMeta.og
    : {}

  const incomingOg = isPlainObject(incomingMeta.og)
    ? incomingMeta.og
    : {}

  const currentTwitter = isPlainObject(currentMeta.twitter)
    ? currentMeta.twitter
    : {}

  const incomingTwitter = isPlainObject(
    incomingMeta.twitter
  )
    ? incomingMeta.twitter
    : {}

  config.meta = {
    ...createDefaultMeta(),
    ...currentMeta,
    ...incomingMeta,

    og: {
      ...currentOg,
      ...incomingOg,
    },

    twitter: {
      ...currentTwitter,
      ...incomingTwitter,
    },
  }

  return config
}

// ==================================================
// ANIMATIONS
// ==================================================

// ==================================================
// DEFAULT ANIMATIONS
// ==================================================

// --------------------------------------------------
// CREATE DEFAULT ANIMATIONS
// --------------------------------------------------

export function createDefaultAnimations() {
  return {
    scroll: {
      enabled: true,
      mode: 'smooth',
      custom: {
        ease: 0.4,
        stepMin: 1,
        stepMax: 60,
      },
    },

    fade: {
      enabled: true,
      duration: 300,
      useTranslate: true,
      translateValue: '5px',
    },
  }
}

// ==================================================
// VALIDATE ANIMATIONS
// ==================================================

// --------------------------------------------------
// VALIDATE ANIMATIONS
// --------------------------------------------------

export function validateAnimations(animations) {
  if (animations === undefined) {
    return {
      valid: true,
    }
  }

  if (!isPlainObject(animations)) {
    return {
      valid: false,
      error: 'As animações devem ser um objeto.',
    }
  }

  const scroll = isPlainObject(animations.scroll)
    ? animations.scroll
    : {}

  const fade = isPlainObject(animations.fade)
    ? animations.fade
    : {}

  // ----------------------------------------------
  // SCROLL ENABLED
  // ----------------------------------------------

  if (
    scroll.enabled !== undefined &&
    typeof scroll.enabled !== 'boolean'
  ) {
    return {
      valid: false,
      error:
        'O estado da animação de scroll deve ser booleano.',
    }
  }

  // ----------------------------------------------
  // SCROLL MODE
  // ----------------------------------------------

  if (
    scroll.mode !== undefined &&
    !['smooth', 'native'].includes(scroll.mode)
  ) {
    return {
      valid: false,
      error:
        'O modo de scroll deve ser "smooth" ou "native".',
    }
  }

  // ----------------------------------------------
  // SCROLL CUSTOM
  // ----------------------------------------------

  const custom = isPlainObject(scroll.custom)
    ? scroll.custom
    : {}

  if (
    custom.ease !== undefined &&
    (typeof custom.ease !== 'number' ||
      !Number.isFinite(custom.ease))
  ) {
    return {
      valid: false,
      error: 'O valor ease do scroll deve ser numérico.',
    }
  }

  if (
    custom.stepMin !== undefined &&
    (typeof custom.stepMin !== 'number' ||
      !Number.isFinite(custom.stepMin))
  ) {
    return {
      valid: false,
      error: 'O stepMin do scroll deve ser numérico.',
    }
  }

  if (
    custom.stepMax !== undefined &&
    (typeof custom.stepMax !== 'number' ||
      !Number.isFinite(custom.stepMax))
  ) {
    return {
      valid: false,
      error: 'O stepMax do scroll deve ser numérico.',
    }
  }

  // ----------------------------------------------
  // FADE ENABLED
  // ----------------------------------------------

  if (
    fade.enabled !== undefined &&
    typeof fade.enabled !== 'boolean'
  ) {
    return {
      valid: false,
      error: 'O estado da animação fade deve ser booleano.',
    }
  }

  // ----------------------------------------------
  // FADE DURATION
  // ----------------------------------------------

  if (
    fade.duration !== undefined &&
    (typeof fade.duration !== 'number' ||
      !Number.isFinite(fade.duration) ||
      fade.duration < 0)
  ) {
    return {
      valid: false,
      error:
        'A duração do fade deve ser um número maior ou igual a zero.',
    }
  }

  // ----------------------------------------------
  // FADE TRANSLATE
  // ----------------------------------------------

  if (
    fade.useTranslate !== undefined &&
    typeof fade.useTranslate !== 'boolean'
  ) {
    return {
      valid: false,
      error: 'useTranslate deve ser booleano.',
    }
  }

  if (
    fade.translateValue !== undefined &&
    typeof fade.translateValue !== 'string'
  ) {
    return {
      valid: false,
      error: 'O valor de translate deve ser um texto.',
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
// UPDATE ANIMATIONS
// ==================================================

// --------------------------------------------------
// UPDATE CONFIG ANIMATIONS
// --------------------------------------------------

export function updateConfigAnimations(config, animations) {
  const current = isPlainObject(config.animations)
    ? config.animations
    : createDefaultAnimations()

  const incoming = isPlainObject(animations)
    ? animations
    : {}

  const currentScroll = isPlainObject(current.scroll)
    ? current.scroll
    : {}

  const incomingScroll = isPlainObject(incoming.scroll)
    ? incoming.scroll
    : {}

  const currentCustom = isPlainObject(currentScroll.custom)
    ? currentScroll.custom
    : {}

  const incomingCustom = isPlainObject(
    incomingScroll.custom
  )
    ? incomingScroll.custom
    : {}

  const currentFade = isPlainObject(current.fade)
    ? current.fade
    : {}

  const incomingFade = isPlainObject(incoming.fade)
    ? incoming.fade
    : {}

  config.animations = {
    ...createDefaultAnimations(),

    ...current,

    ...incoming,

    scroll: {
      ...createDefaultAnimations().scroll,
      ...currentScroll,
      ...incomingScroll,

      custom: {
        ...createDefaultAnimations().scroll.custom,
        ...currentCustom,
        ...incomingCustom,
      },
    },

    fade: {
      ...createDefaultAnimations().fade,
      ...currentFade,
      ...incomingFade,
    },
  }

  return config
}

// ==================================================
// PAGE INIT
// ==================================================

// ==================================================
// GET PAGE INIT
// ==================================================

// --------------------------------------------------
// GET PAGE INIT
// --------------------------------------------------

export function getPageInit(config) {
  if (
    typeof config?.config?.pageInit === 'string' &&
    config.config.pageInit.trim()
  ) {
    return config.config.pageInit
  }

  return '/home'
}

// ==================================================
// UPDATE PAGE INIT
// ==================================================

// --------------------------------------------------
// UPDATE CONFIG PAGE INIT
// --------------------------------------------------

export function updateConfigPageInit(config, pageInit) {
  if (typeof pageInit !== 'string' || !pageInit.trim()) {
    return config
  }

  if (!isPlainObject(config.config)) {
    config.config = {}
  }

  config.config.pageInit = pageInit.trim()

  return config
}

// ==================================================
// PROFILE
// ==================================================

// --------------------------------------------------
// UPDATE PROFILE IDENTITY
// --------------------------------------------------

function updateProfileIdentity(config, name, username) {
  if (!isPlainObject(config.profile)) {
    config.profile = {}
  }

  config.profile.name = name.trim()

  config.profile.username = `@${username}`

  return config
}

// ==================================================
// OVERVIEW
// ==================================================

// ==================================================
// CREATE OVERVIEW
// ==================================================

// --------------------------------------------------
// CREATE OVERVIEW
// --------------------------------------------------

export function createOverview({ user, config }) {
  const profile = isPlainObject(config?.profile)
    ? config.profile
    : {}

  const meta = isPlainObject(config?.meta)
    ? config.meta
    : createDefaultMeta()

  const animations = isPlainObject(config?.animations)
    ? config.animations
    : createDefaultAnimations()

  return {
    success: true,

    user: serializeUser(user),

    profile: {
      name: profile.name || user.name || '',

      username: profile.username || `@${user.username}`,

      description:
        typeof profile.description === 'string'
          ? profile.description
          : '',
    },

    meta: {
      ...createDefaultMeta(),
      ...cloneObject(meta),

      og: {
        ...createDefaultMeta().og,
        ...(isPlainObject(meta.og) ? meta.og : {}),
      },

      twitter: {
        ...createDefaultMeta().twitter,
        ...(isPlainObject(meta.twitter)
          ? meta.twitter
          : {}),
      },
    },

    config: {
      pageInit: getPageInit(config),
    },

    animations: {
      ...createDefaultAnimations(),
      ...cloneObject(animations),

      scroll: {
        ...createDefaultAnimations().scroll,
        ...(isPlainObject(animations.scroll)
          ? animations.scroll
          : {}),

        custom: {
          ...createDefaultAnimations().scroll.custom,
          ...(isPlainObject(animations.scroll?.custom)
            ? animations.scroll.custom
            : {}),
        },
      },

      fade: {
        ...createDefaultAnimations().fade,
        ...(isPlainObject(animations.fade)
          ? animations.fade
          : {}),
      },
    },
  }
}

// ==================================================
// UPDATE CONFIG OVERVIEW
// ==================================================

// --------------------------------------------------
// UPDATE CONFIG OVERVIEW
// --------------------------------------------------

export function updateConfigOverview(
  config,
  { name, username, meta, pageInit, animations } = {}
) {
  if (typeof name === 'string' && name.trim()) {
    if (!isPlainObject(config.profile)) {
      config.profile = {}
    }

    config.profile.name = name.trim()
  }

  if (typeof username === 'string' && username.trim()) {
    if (!isPlainObject(config.profile)) {
      config.profile = {}
    }

    config.profile.username = `@${username.trim()}`
  }

  if (meta !== undefined) {
    updateConfigMeta(config, meta)
  }

  if (pageInit !== undefined) {
    updateConfigPageInit(config, pageInit)
  }

  if (animations !== undefined) {
    updateConfigAnimations(config, animations)
  }

  return config
}

// ==================================================
// ROUTES
// ==================================================

// ==================================================
// REGISTER OVERVIEW ROUTES
// ==================================================

// --------------------------------------------------
// REGISTER OVERVIEW ROUTES
// --------------------------------------------------

export function registerOverviewRoutes(app, clientRoot) {
  // ==================================================
  // GET OVERVIEW
  // ==================================================

  app.get('/api/user/overview', async (req, res) => {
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
      // CONFIG
      // ------------------------------------------

      let config

      try {
        config = await readClientConfig(clientPath)
      } catch {
        return sendClientNotFoundError(res)
      }

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      return res.json(
        createOverview({
          user: auth.user,
          config,
        })
      )
    } catch (error) {
      console.error('[USER OVERVIEW GET]', error)

      return res.status(500).json({
        success: false,
        error: 'Não foi possível carregar a visão geral.',
      })
    }
  })

  // ==================================================
  // UPDATE OVERVIEW
  // ==================================================

  app.put('/api/user/overview', async (req, res) => {
    let result = null

    let previousUsers = null
    let previousConfig = null

    let oldClientPath = null
    let newClientPath = null

    let usernameChanged = false
    let sessionUpdated = false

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

      const body = req.body || {}

      const requestedName =
        typeof body.name === 'string'
          ? body.name.trim()
          : auth.user.name

      const requestedUsername =
        typeof body.username === 'string'
          ? body.username.trim()
          : auth.user.username

      const meta = body.meta

      const pageInit = body.pageInit

      const animations = body.animations

      // ------------------------------------------
      // VALIDATE PROFILE
      // ------------------------------------------

      const profileValidation = validateProfileData(
        requestedName,
        ''
      )

      if (!profileValidation.valid) {
        return res.status(400).json({
          success: false,
          error: profileValidation.error,
        })
      }

      // ------------------------------------------
      // VALIDATE USERNAME
      // ------------------------------------------

      const usernameValidation = validateUsername(
        requestedUsername
      )

      if (!usernameValidation.valid) {
        return res.status(400).json({
          success: false,
          error: usernameValidation.error,
        })
      }

      const newUsername = usernameValidation.username

      // ------------------------------------------
      // VALIDATE META
      // ------------------------------------------

      const metaValidation = validateMeta(meta)

      if (!metaValidation.valid) {
        return res.status(400).json({
          success: false,
          error: metaValidation.error,
        })
      }

      // ------------------------------------------
      // VALIDATE ANIMATIONS
      // ------------------------------------------

      const animationsValidation =
        validateAnimations(animations)

      if (!animationsValidation.valid) {
        return res.status(400).json({
          success: false,
          error: animationsValidation.error,
        })
      }

      // ------------------------------------------
      // USERS
      // ------------------------------------------

      const users = await auth.users

      previousUsers = structuredClone(users)

      // ------------------------------------------
      // FIND USER
      // ------------------------------------------

      const userIndex = users.findIndex(
        (item) => item && item.id === auth.user.id
      )

      if (userIndex === -1) {
        return res.status(404).json({
          success: false,
          error: 'Usuário não encontrado.',
        })
      }

      const currentUser = users[userIndex]

      const currentUsername = String(
        currentUser.username || ''
      )
        .replace(/^@+/, '')
        .trim()

      // ------------------------------------------
      // DUPLICATE USERNAME
      // ------------------------------------------

      const duplicateUser = users.find((item) => {
        if (!item || item.id === currentUser.id) {
          return false
        }

        const itemUsername = String(item.username || '')
          .replace(/^@+/, '')
          .trim()
          .toLowerCase()

        return itemUsername === newUsername.toLowerCase()
      })

      if (duplicateUser) {
        return res.status(409).json({
          success: false,
          error: 'Esse @username já está em uso.',
        })
      }

      // ------------------------------------------
      // CLIENT PATHS
      // ------------------------------------------

      oldClientPath = resolveUserClient(
        clientRoot,
        currentUser
      )

      newClientPath = resolveClientRoot(
        clientRoot,
        newUsername
      )

      usernameChanged = currentUsername !== newUsername

      // ------------------------------------------
      // READ CONFIG
      // ------------------------------------------

      try {
        previousConfig =
          await readClientConfig(oldClientPath)
      } catch {
        return sendClientNotFoundError(res)
      }

      const config = structuredClone(previousConfig)

      // ------------------------------------------
      // UPDATE CONFIG
      // ------------------------------------------

      updateConfigOverview(config, {
        name: requestedName,

        username: newUsername,

        meta,

        pageInit,

        animations,
      })

      // ------------------------------------------
      // RENAME CLIENT
      // ------------------------------------------

      if (usernameChanged) {
        // ----------------------------------------
        // CHECK DESTINATION
        // ----------------------------------------

        try {
          await fs.access(newClientPath)

          return res.status(409).json({
            success: false,
            error:
              'O diretório do novo @username já existe.',
          })
        } catch (error) {
          if (error?.code !== 'ENOENT') {
            throw error
          }
        }

        // ----------------------------------------
        // RENAME
        // ----------------------------------------

        await fs.rename(oldClientPath, newClientPath)
      }

      // ------------------------------------------
      // WRITE CONFIG
      // ------------------------------------------

      await writeClientConfig(newClientPath, config)

      // ------------------------------------------
      // UPDATE USER
      // ------------------------------------------

      currentUser.username = newUsername

      currentUser.name = requestedName

      // ------------------------------------------
      // WRITE USERS
      // ------------------------------------------

      await writeUsers(users)

      // ------------------------------------------
      // UPDATE SESSION
      // ------------------------------------------

      if (usernameChanged) {
        const sessionId = getSessionId(req)

        if (sessionId) {
          sessionUpdated = updateSessionUsername(
            sessionId,
            newUsername
          )
        }
      }

      // ------------------------------------------
      // RESULT
      // ------------------------------------------

      result = createOverview({
        user: currentUser,
        config,
      })

      return res.json({
        ...result,

        success: true,

        user: serializeUser(currentUser),

        usernameChanged,
      })
    } catch (error) {
      console.error('[USER OVERVIEW PUT]', error)

      // ==========================================
      // ROLLBACK SESSION
      // ==========================================

      if (sessionUpdated && result?.user?.username) {
        try {
          const sessionId = getSessionId(req)

          if (sessionId) {
            const oldUsername = String(
              previousUsers?.find(
                (item) => item?.id === result.user.id
              )?.username || ''
            )

            if (oldUsername) {
              updateSessionUsername(sessionId, oldUsername)
            }
          }
        } catch {
          // Ignore rollback failure.
        }
      }

      // ==========================================
      // ROLLBACK USERS
      // ==========================================

      if (previousUsers) {
        try {
          await writeUsers(previousUsers)
        } catch {
          // Ignore rollback failure.
        }
      }

      // ==========================================
      // ROLLBACK CLIENT
      // ==========================================

      if (
        usernameChanged &&
        oldClientPath &&
        newClientPath
      ) {
        try {
          await fs.access(newClientPath)

          await fs.rename(newClientPath, oldClientPath)
        } catch {
          // Ignore rollback failure.
        }
      }

      // ==========================================
      // ROLLBACK CONFIG
      // ==========================================

      if (previousConfig && oldClientPath) {
        try {
          await writeClientConfig(
            oldClientPath,
            previousConfig
          )
        } catch {
          // Ignore rollback failure.
        }
      }

      // ==========================================
      // RESPONSE
      // ==========================================

      return res.status(500).json({
        success: false,
        error:
          error?.message ||
          'Não foi possível atualizar a visão geral.',
      })
    }
  })
}

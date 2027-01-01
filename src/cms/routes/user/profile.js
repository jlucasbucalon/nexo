// ==================================================
// NEXO USER
// USER ROUTES
// PROFILE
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
  sendAuthenticationError,
  sendClientNotFoundError,
  isPlainObject,
} from './helpers.js'

// ==================================================
// DEFAULT PROFILE
// ==================================================

// --------------------------------------------------
// CREATE DEFAULT PROFILE
// --------------------------------------------------

export function createDefaultProfile() {
  return {
    name: '',
    username: '',
    description: '',
  }
}

// ==================================================
// PROFILE
// ==================================================

// --------------------------------------------------
// GET PROFILE DATA
// --------------------------------------------------

export function getProfileData(config, user) {
  const profile = isPlainObject(config?.profile)
    ? config.profile
    : {}

  return {
    name:
      typeof profile.name === 'string'
        ? profile.name
        : typeof user?.name === 'string'
          ? user.name
          : '',

    username:
      typeof profile.username === 'string'
        ? profile.username
        : user?.username
          ? `@${user.username}`
          : '',

    description:
      typeof profile.description === 'string'
        ? profile.description
        : '',
  }
}

// ==================================================
// VALIDATE PROFILE UPDATE
// ==================================================

// --------------------------------------------------
// VALIDATE PROFILE UPDATE
// --------------------------------------------------

export function validateProfileUpdate(name, description) {
  // ----------------------------------------------
  // NAME
  // ----------------------------------------------

  if (typeof name !== 'string' || !name.trim()) {
    return {
      valid: false,
      error: 'O nome é obrigatório.',
    }
  }

  if (name.trim().length > 60) {
    return {
      valid: false,
      error: 'O nome deve ter no máximo 60 caracteres.',
    }
  }

  // ----------------------------------------------
  // DESCRIPTION
  // ----------------------------------------------

  if (typeof description !== 'string') {
    return {
      valid: false,
      error: 'A descrição deve ser um texto.',
    }
  }

  if (description.length > 160) {
    return {
      valid: false,
      error:
        'A descrição deve ter no máximo 160 caracteres.',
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
// UPDATE PROFILE
// ==================================================

// --------------------------------------------------
// UPDATE CONFIG PROFILE
// --------------------------------------------------

export function updateConfigProfile(
  config,
  { name, username, description } = {}
) {
  const current = isPlainObject(config.profile)
    ? config.profile
    : {}

  config.profile = {
    ...createDefaultProfile(),
    ...current,
  }

  if (typeof name === 'string') {
    config.profile.name = name.trim()
  }

  if (typeof username === 'string' && username.trim()) {
    const cleanUsername = username.trim().replace(/^@+/, '')

    config.profile.username = `@${cleanUsername}`
  }

  if (typeof description === 'string') {
    config.profile.description = description
  }

  return config
}

// ==================================================
// ROUTES
// ==================================================

// ==================================================
// REGISTER PROFILE ROUTES
// ==================================================

// --------------------------------------------------
// REGISTER PROFILE ROUTES
// --------------------------------------------------

export function registerProfileRoutes(app, clientRoot) {
  // ==================================================
  // GET PROFILE
  // ==================================================

  app.get('/api/user/profile', async (req, res) => {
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
      // PROFILE
      // ------------------------------------------

      const profile = getProfileData(config, auth.user)

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      return res.json({
        success: true,

        profile,

        user: {
          id: auth.user.id,
          username: auth.user.username,
          name: auth.user.name,
          email: auth.user.email,
        },
      })
    } catch (error) {
      console.error('[USER PROFILE GET]', error)

      return res.status(500).json({
        success: false,
        error: 'Não foi possível carregar o perfil.',
      })
    }
  })

  // ==================================================
  // UPDATE PROFILE
  // ==================================================

  app.put('/api/user/profile', async (req, res) => {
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

      const name =
        typeof body.name === 'string'
          ? body.name.trim()
          : ''

      const description =
        typeof body.description === 'string'
          ? body.description
          : ''

      // ------------------------------------------
      // VALIDATE
      // ------------------------------------------

      const validation = validateProfileUpdate(
        name,
        description
      )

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
      // READ CONFIG
      // ------------------------------------------

      let config

      try {
        config = await readClientConfig(clientPath)
      } catch {
        return sendClientNotFoundError(res)
      }

      // ------------------------------------------
      // UPDATE CONFIG
      // ------------------------------------------

      updateConfigProfile(config, {
        name,
        username: auth.user.username,
        description,
      })

      // ------------------------------------------
      // WRITE CONFIG
      // ------------------------------------------

      await writeClientConfig(clientPath, config)

      // ------------------------------------------
      // UPDATE USER
      // ------------------------------------------

      const users = auth.users

      const userIndex = users.findIndex(
        (item) => item && item.id === auth.user.id
      )

      if (userIndex !== -1) {
        users[userIndex].name = name
      }

      // ------------------------------------------
      // SAVE USERS
      // ------------------------------------------

      if (userIndex !== -1) {
        const { writeUsers } = await import('./helpers.js')

        await writeUsers(users)
      }

      // ------------------------------------------
      // PROFILE
      // ------------------------------------------

      const profile = getProfileData(config, {
        ...auth.user,
        name,
      })

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      return res.json({
        success: true,

        profile,

        user: {
          id: auth.user.id,
          username: auth.user.username,
          name,
          email: auth.user.email,
        },
      })
    } catch (error) {
      console.error('[USER PROFILE PUT]', error)

      return res.status(500).json({
        success: false,
        error:
          error?.message ||
          'Não foi possível atualizar o perfil.',
      })
    }
  })
}

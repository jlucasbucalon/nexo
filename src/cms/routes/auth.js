import fs from 'fs/promises'
import path from 'path'

import {
  hashPassword,
  verifyPassword,
  createSession,
  getRequestSession,
  setSessionCookie,
  clearSessionCookie,
} from '../auth/index.js'

import {
  validateClientUsername,
  resolveClientRoot,
} from '../client/index.js'

// ==================================================
// AUTH ROUTES
// ==================================================

// --------------------------------------------------
// USERS DATABASE
// --------------------------------------------------

function resolveUsersFile() {
  const projectRoot = path.resolve(process.cwd())

  return path.join(projectRoot, 'data', 'users.json')
}

// ==================================================
// USERS STORAGE
// ==================================================

// --------------------------------------------------
// ENSURE USERS FILE
// --------------------------------------------------

async function ensureUsersFile() {
  const usersFile = resolveUsersFile()

  const usersDirectory = path.dirname(usersFile)

  await fs.mkdir(usersDirectory, {
    recursive: true,
  })

  try {
    await fs.access(usersFile)
  } catch (error) {
    if (error?.code !== 'ENOENT') {
      throw error
    }

    await fs.writeFile(usersFile, '[]\n', 'utf8')
  }

  return usersFile
}

// --------------------------------------------------
// READ USERS
// --------------------------------------------------

async function readUsers() {
  const usersFile = await ensureUsersFile()

  const content = await fs.readFile(usersFile, 'utf8')

  if (!content.trim()) {
    return []
  }

  let users

  try {
    users = JSON.parse(content)
  } catch {
    throw new Error(
      'O arquivo de usuários contém dados inválidos.'
    )
  }

  if (!Array.isArray(users)) {
    throw new Error(
      'O arquivo de usuários deve conter uma lista.'
    )
  }

  return users
}

// --------------------------------------------------
// WRITE USERS
// --------------------------------------------------

async function writeUsers(users) {
  const usersFile = await ensureUsersFile()

  await fs.writeFile(
    usersFile,
    `${JSON.stringify(users, null, 2)}\n`,
    'utf8'
  )
}

// ==================================================
// NORMALIZE EMAIL
// ==================================================

function normalizeEmail(email) {
  if (typeof email !== 'string') {
    return ''
  }

  return email.trim().toLowerCase()
}

// ==================================================
// VALIDATE EMAIL
// ==================================================

function validateEmail(email) {
  if (!email) {
    return {
      valid: false,
      error: 'O e-mail é obrigatório.',
    }
  }

  if (email.length > 254) {
    return {
      valid: false,
      error: 'O e-mail é muito longo.',
    }
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

  if (!emailPattern.test(email)) {
    return {
      valid: false,
      error: 'Informe um e-mail válido.',
    }
  }

  return {
    valid: true,
  }
}

// ==================================================
// REGISTER
// ==================================================

export function registerAuthRoutes(app, clientRoot) {
  // ==================================================
  // REGISTER
  // ==================================================

  app.post('/api/auth/register', async (req, res) => {
    try {
      // --------------------------------------------
      // BODY
      // --------------------------------------------

      const body = req.body || {}

      // --------------------------------------------
      // DATA
      // --------------------------------------------

      const username =
        typeof body.username === 'string'
          ? body.username.trim().replace(/^@+/, '')
          : ''

      const name =
        typeof body.name === 'string'
          ? body.name.trim()
          : ''

      const description =
        typeof body.description === 'string'
          ? body.description.trim()
          : ''

      const email = normalizeEmail(body.email)

      const password =
        typeof body.password === 'string'
          ? body.password
          : ''

      // --------------------------------------------
      // USERNAME
      // --------------------------------------------

      const usernameValidation =
        validateClientUsername(username)

      if (!usernameValidation.valid) {
        res.status(400).json({
          success: false,
          error: usernameValidation.error,
        })

        return
      }

      // --------------------------------------------
      // NAME
      // --------------------------------------------

      if (!name) {
        res.status(400).json({
          success: false,
          error: 'O nome é obrigatório.',
        })

        return
      }

      if (name.length > 60) {
        res.status(400).json({
          success: false,
          error: 'O nome deve ter no máximo 60 caracteres.',
        })

        return
      }

      // --------------------------------------------
      // DESCRIPTION
      // --------------------------------------------

      if (description.length > 160) {
        res.status(400).json({
          success: false,
          error:
            'A descrição deve ter no máximo 160 caracteres.',
        })

        return
      }

      // --------------------------------------------
      // EMAIL
      // --------------------------------------------

      const emailValidation = validateEmail(email)

      if (!emailValidation.valid) {
        res.status(400).json({
          success: false,
          error: emailValidation.error,
        })

        return
      }

      // --------------------------------------------
      // PASSWORD
      // --------------------------------------------

      if (
        typeof password !== 'string' ||
        password.length < 8
      ) {
        res.status(400).json({
          success: false,
          error:
            'A senha deve ter pelo menos 8 caracteres.',
        })

        return
      }

      // --------------------------------------------
      // USERS
      // --------------------------------------------

      const users = await readUsers()

      // --------------------------------------------
      // EMAIL EXISTS
      // --------------------------------------------

      const emailExists = users.some(
        (user) => user.email === email
      )

      if (emailExists) {
        res.status(409).json({
          success: false,
          error: 'Este e-mail já está cadastrado.',
        })

        return
      }

      // --------------------------------------------
      // USERNAME EXISTS
      // --------------------------------------------

      const usernameExists = users.some(
        (user) => user.username === usernameValidation.value
      )

      if (usernameExists) {
        res.status(409).json({
          success: false,
          error: 'Este nome de usuário já está cadastrado.',
        })

        return
      }

      // --------------------------------------------
      // HASH PASSWORD
      // --------------------------------------------

      const passwordHash = hashPassword(password)

      // --------------------------------------------
      // CREATE CLIENT
      // --------------------------------------------

      const clientDirectory = resolveClientRoot(
        clientRoot,
        usernameValidation.value
      )

      try {
        await fs.access(clientDirectory)

        res.status(409).json({
          success: false,
          error: 'Este perfil já existe.',
        })

        return
      } catch (error) {
        if (error?.code !== 'ENOENT') {
          throw error
        }
      }

      // --------------------------------------------
      // IMPORT CREATE CLIENT
      // --------------------------------------------

      const { createClient } =
        await import('../client/index.js')

      const client = await createClient({
        username: usernameValidation.value,

        name,

        description,

        clientRoot,
      })

      // --------------------------------------------
      // CREATE USER RECORD
      // --------------------------------------------

      const user = {
        id: `user-${Date.now()}-${Math.random()
          .toString(36)
          .slice(2, 10)}`,

        username: usernameValidation.value,

        name,

        email,

        passwordHash,

        createdAt: new Date().toISOString(),
      }

      // --------------------------------------------
      // SAVE USER
      // --------------------------------------------

      users.push(user)

      try {
        await writeUsers(users)
      } catch (error) {
        // ------------------------------------------
        // ROLLBACK CLIENT
        // ------------------------------------------

        try {
          await fs.rm(client.path, {
            recursive: true,
            force: true,
          })
        } catch {
          // Ignore rollback error.
        }

        throw error
      }

      // --------------------------------------------
      // SESSION
      // --------------------------------------------

      const session = createSession(user.username)

      setSessionCookie(res, session.id)

      // --------------------------------------------
      // RESPONSE
      // --------------------------------------------

      console.log(
        `[NEXO AUTH] Usuário criado: @${user.username}`
      )

      res.status(201).json({
        success: true,

        user: {
          id: user.id,
          username: user.username,
          name: user.name,
          email: user.email,
        },

        client: {
          username: client.username,

          name: client.name,

          path: `/${client.client}`,
        },
      })
    } catch (error) {
      // --------------------------------------------
      // VALIDATION
      // --------------------------------------------

      if (
        error?.message?.includes('obrigatório') ||
        error?.message?.includes('deve ter') ||
        error?.message?.includes('deve ser') ||
        error?.message?.includes('pode conter') ||
        error?.message?.includes('válido')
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
        '[NEXO AUTH] Erro ao registrar usuário:',
        error
      )

      res.status(500).json({
        success: false,
        error: 'Erro interno ao criar usuário.',
      })
    }
  })

  // ==================================================
  // LOGIN
  // ==================================================

  app.post('/api/auth/login', async (req, res) => {
    try {
      // --------------------------------------------
      // BODY
      // --------------------------------------------

      const body = req.body || {}

      // --------------------------------------------
      // DATA
      // --------------------------------------------

      const email = normalizeEmail(body.email)

      const password =
        typeof body.password === 'string'
          ? body.password
          : ''

      // --------------------------------------------
      // EMAIL
      // --------------------------------------------

      const emailValidation = validateEmail(email)

      if (!emailValidation.valid) {
        res.status(400).json({
          success: false,
          error: emailValidation.error,
        })

        return
      }

      // --------------------------------------------
      // PASSWORD
      // --------------------------------------------

      if (!password) {
        res.status(400).json({
          success: false,
          error: 'A senha é obrigatória.',
        })

        return
      }

      // --------------------------------------------
      // USERS
      // --------------------------------------------

      const users = await readUsers()

      const user = users.find(
        (item) => item.email === email
      )

      // --------------------------------------------
      // INVALID LOGIN
      // --------------------------------------------

      if (!user) {
        res.status(401).json({
          success: false,
          error: 'E-mail ou senha inválidos.',
        })

        return
      }

      // --------------------------------------------
      // VERIFY PASSWORD
      // --------------------------------------------

      const validPassword = verifyPassword(
        password,
        user.passwordHash
      )

      if (!validPassword) {
        res.status(401).json({
          success: false,
          error: 'E-mail ou senha inválidos.',
        })

        return
      }

      // --------------------------------------------
      // SESSION
      // --------------------------------------------

      const session = createSession(user.username)

      setSessionCookie(res, session.id)

      // --------------------------------------------
      // RESPONSE
      // --------------------------------------------

      console.log(
        `[NEXO AUTH] Login realizado: @${user.username}`
      )

      res.json({
        success: true,

        user: {
          id: user.id,

          username: user.username,

          name: user.name,

          email: user.email,
        },
      })
    } catch (error) {
      console.error('[NEXO AUTH] Erro no login:', error)

      res.status(500).json({
        success: false,
        error: 'Erro interno ao realizar login.',
      })
    }
  })

  // ==================================================
  // CURRENT USER
  // ==================================================

  app.get('/api/auth/me', async (req, res) => {
    try {
      // --------------------------------------------
      // SESSION
      // --------------------------------------------

      const session = getRequestSession(req)

      if (!session) {
        res.status(401).json({
          success: false,
          authenticated: false,
          error: 'Usuário não autenticado.',
        })

        return
      }

      // --------------------------------------------
      // USERS
      // --------------------------------------------

      const users = await readUsers()

      const user = users.find(
        (item) => item.username === session.username
      )

      if (!user) {
        clearSessionCookie(res)

        res.status(401).json({
          success: false,
          authenticated: false,
          error: 'Usuário não encontrado.',
        })

        return
      }

      // --------------------------------------------
      // RESPONSE
      // --------------------------------------------

      res.json({
        success: true,
        authenticated: true,

        user: {
          id: user.id,

          username: user.username,

          name: user.name,

          email: user.email,
        },
      })
    } catch (error) {
      console.error(
        '[NEXO AUTH] Erro ao recuperar usuário:',
        error
      )

      res.status(500).json({
        success: false,
        authenticated: false,
        error: 'Erro interno ao recuperar sessão.',
      })
    }
  })

  // ==================================================
  // LOGOUT
  // ==================================================

  app.post('/api/auth/logout', async (req, res) => {
    try {
      // --------------------------------------------
      // SESSION
      // --------------------------------------------

      const { getSessionId, deleteSession } =
        await import('../auth/index.js')

      const sessionId = getSessionId(req)

      if (sessionId) {
        deleteSession(sessionId)
      }

      // --------------------------------------------
      // CLEAR COOKIE
      // --------------------------------------------

      clearSessionCookie(res)

      // --------------------------------------------
      // RESPONSE
      // --------------------------------------------

      res.json({
        success: true,
      })
    } catch (error) {
      console.error('[NEXO AUTH] Erro ao sair:', error)

      res.status(500).json({
        success: false,
        error: 'Erro interno ao sair.',
      })
    }
  })
}

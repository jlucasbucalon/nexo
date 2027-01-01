// ==================================================
// NEXO USER
// USER ROUTES
// HELPERS
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import fs from 'fs/promises'
import path from 'path'

import { getRequestSession } from '../../auth/index.js'

import { resolveClientRoot } from '../../client/index.js'

// ==================================================
// USERS DATABASE
// ==================================================

// ==================================================
// RESOLVE USERS FILE
// ==================================================

// --------------------------------------------------
// RESOLVE USERS FILE
// --------------------------------------------------

export function resolveUsersFile() {
  const projectRoot = path.resolve(process.cwd())

  return path.join(projectRoot, 'data', 'users.json')
}

// ==================================================
// READ USERS
// ==================================================

// --------------------------------------------------
// READ USERS
// --------------------------------------------------

export async function readUsers() {
  const usersFile = resolveUsersFile()

  try {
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
  } catch (error) {
    if (error?.code === 'ENOENT') {
      return []
    }

    throw error
  }
}

// ==================================================
// WRITE USERS
// ==================================================

// --------------------------------------------------
// WRITE USERS
// --------------------------------------------------

export async function writeUsers(users) {
  const usersFile = resolveUsersFile()

  await fs.mkdir(path.dirname(usersFile), {
    recursive: true,
  })

  await fs.writeFile(
    usersFile,
    `${JSON.stringify(users, null, 2)}\n`,
    'utf8'
  )
}

// ==================================================
// AUTHENTICATED USER
// ==================================================

// --------------------------------------------------
// GET AUTHENTICATED USER
// --------------------------------------------------

export async function getAuthenticatedUser(req) {
  // ----------------------------------------------
  // SESSION
  // ----------------------------------------------

  const session = getRequestSession(req)

  if (!session) {
    return {
      authenticated: false,
      session: null,
      user: null,
      users: [],
    }
  }

  // ----------------------------------------------
  // USERS
  // ----------------------------------------------

  const users = await readUsers()

  // ----------------------------------------------
  // FIND USER
  // ----------------------------------------------

  const user = users.find(
    (item) => item && item.username === session.username
  )

  if (!user) {
    return {
      authenticated: false,
      session: null,
      user: null,
      users,
    }
  }

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return {
    authenticated: true,
    session,
    user,
    users,
  }
}

// ==================================================
// USER CLIENT
// ==================================================

// --------------------------------------------------
// RESOLVE USER CLIENT
// --------------------------------------------------

export function resolveUserClient(clientRoot, user) {
  if (
    !user ||
    typeof user.username !== 'string' ||
    !user.username.trim()
  ) {
    throw new Error('Usuário inválido.')
  }

  return resolveClientRoot(clientRoot, user.username)
}

// ==================================================
// PUBLIC USER DATA
// ==================================================

// --------------------------------------------------
// SERIALIZE USER
// --------------------------------------------------

export function serializeUser(user) {
  return {
    id: user.id,

    username: user.username,

    name: user.name,

    email: user.email,

    createdAt: user.createdAt,
  }
}

// ==================================================
// USERNAME
// ==================================================

// --------------------------------------------------
// VALIDATE USERNAME
// --------------------------------------------------

export function validateUsername(username) {
  if (typeof username !== 'string' || !username.trim()) {
    return {
      valid: false,
      error: 'O @username é obrigatório.',
    }
  }

  const normalized = username.trim().replace(/^@+/, '')

  if (!normalized) {
    return {
      valid: false,
      error: 'O @username é obrigatório.',
    }
  }

  if (normalized.length < 3) {
    return {
      valid: false,
      error: 'O @username deve ter no mínimo 3 caracteres.',
    }
  }

  if (normalized.length > 30) {
    return {
      valid: false,
      error:
        'O @username deve ter no máximo 30 caracteres.',
    }
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(normalized)) {
    return {
      valid: false,
      error:
        'O @username pode conter apenas letras, números, _ e -.',
    }
  }

  return {
    valid: true,
    username: normalized,
  }
}

// ==================================================
// PROFILE VALIDATION
// ==================================================

// --------------------------------------------------
// VALIDATE PROFILE
// --------------------------------------------------

export function validateProfileData(name, description) {
  // ----------------------------------------------
  // NAME
  // ----------------------------------------------

  if (typeof name !== 'string' || !name.trim()) {
    return {
      valid: false,
      error: 'O nome é obrigatório.',
    }
  }

  if (name.length > 60) {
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
// OBJECT HELPERS
// ==================================================

// --------------------------------------------------
// IS PLAIN OBJECT
// --------------------------------------------------

export function isPlainObject(value) {
  return (
    value !== null &&
    typeof value === 'object' &&
    !Array.isArray(value)
  )
}

// --------------------------------------------------
// CLONE OBJECT
// --------------------------------------------------

export function cloneObject(value) {
  return isPlainObject(value) ? structuredClone(value) : {}
}

// ==================================================
// ERROR HELPERS
// ==================================================

// --------------------------------------------------
// SEND AUTHENTICATION ERROR
// --------------------------------------------------

export function sendAuthenticationError(res) {
  res.status(401).json({
    success: false,
    authenticated: false,
    error: 'Usuário não autenticado.',
  })
}

// --------------------------------------------------
// SEND NOT FOUND ERROR
// --------------------------------------------------

export function sendClientNotFoundError(res) {
  res.status(404).json({
    success: false,
    error: 'Perfil do Nexo não encontrado.',
  })
}

// --------------------------------------------------
// SEND INTERNAL ERROR
// --------------------------------------------------

export function sendInternalError(res, message) {
  res.status(500).json({
    success: false,
    error: message || 'Erro interno no servidor.',
  })
}

// ==================================================
// PATH HELPERS
// ==================================================

// --------------------------------------------------
// GET CLIENT PUBLIC PATH
// --------------------------------------------------

export function getClientPublicPath(clientPath) {
  return `/${path.basename(clientPath)}`
}

// ==================================================
// ERROR CLASSIFICATION
// ==================================================

// --------------------------------------------------
// IS CLIENT NOT FOUND ERROR
// --------------------------------------------------

export function isClientNotFoundError(error) {
  return error?.code === 'ENOENT'
}

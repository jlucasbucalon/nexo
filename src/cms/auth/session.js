import crypto from 'crypto'

// ==================================================
// SESSION
// ==================================================

// --------------------------------------------------
// CONFIG
// --------------------------------------------------

const SESSION_TTL = 1000 * 60 * 60 * 24 * 7

// ==================================================
// STORAGE
// ==================================================

const sessions = new Map()

// ==================================================
// CREATE SESSION
// ==================================================

export function createSession(username) {
  // ----------------------------------------------
  // VALIDATE USERNAME
  // ----------------------------------------------

  if (typeof username !== 'string' || !username.trim()) {
    throw new Error('O usuário da sessão é obrigatório.')
  }

  // ----------------------------------------------
  // SESSION ID
  // ----------------------------------------------

  const sessionId = crypto.randomBytes(32).toString('hex')

  // ----------------------------------------------
  // CREATED AT
  // ----------------------------------------------

  const createdAt = Date.now()

  // ----------------------------------------------
  // EXPIRES AT
  // ----------------------------------------------

  const expiresAt = createdAt + SESSION_TTL

  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------

  sessions.set(sessionId, {
    username: username.trim(),
    createdAt,
    expiresAt,
  })

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return {
    id: sessionId,
    username: username.trim(),
    createdAt,
    expiresAt,
  }
}

// ==================================================
// GET SESSION
// ==================================================

export function getSession(sessionId) {
  // ----------------------------------------------
  // VALIDATE
  // ----------------------------------------------

  if (typeof sessionId !== 'string' || !sessionId.trim()) {
    return null
  }

  // ----------------------------------------------
  // FIND
  // ----------------------------------------------

  const session = sessions.get(sessionId)

  if (!session) {
    return null
  }

  // ----------------------------------------------
  // EXPIRED
  // ----------------------------------------------

  if (Date.now() >= session.expiresAt) {
    sessions.delete(sessionId)
    return null
  }

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return {
    ...session,
  }
}

// ==================================================
// UPDATE SESSION USERNAME
// ==================================================

// --------------------------------------------------
// UPDATE SESSION USERNAME
// --------------------------------------------------

export function updateSessionUsername(sessionId, username) {
  // ----------------------------------------------
  // VALIDATE SESSION ID
  // ----------------------------------------------

  if (typeof sessionId !== 'string' || !sessionId.trim()) {
    return null
  }

  // ----------------------------------------------
  // VALIDATE USERNAME
  // ----------------------------------------------

  if (typeof username !== 'string' || !username.trim()) {
    throw new Error('O usuário da sessão é obrigatório.')
  }

  // ----------------------------------------------
  // FIND SESSION
  // ----------------------------------------------

  const session = sessions.get(sessionId)

  if (!session) {
    return null
  }

  // ----------------------------------------------
  // EXPIRED
  // ----------------------------------------------

  if (Date.now() >= session.expiresAt) {
    sessions.delete(sessionId)
    return null
  }

  // ----------------------------------------------
  // UPDATE
  // ----------------------------------------------

  const nextSession = {
    ...session,
    username: username.trim(),
  }

  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------

  sessions.set(sessionId, nextSession)

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return {
    ...nextSession,
  }
}

// ==================================================
// DELETE SESSION
// ==================================================

export function deleteSession(sessionId) {
  // ----------------------------------------------
  // VALIDATE
  // ----------------------------------------------

  if (typeof sessionId !== 'string' || !sessionId.trim()) {
    return false
  }

  // ----------------------------------------------
  // DELETE
  // ----------------------------------------------

  return sessions.delete(sessionId)
}

// ==================================================
// CLEANUP
// ==================================================

export function cleanupSessions() {
  const now = Date.now()

  for (const [sessionId, session] of sessions) {
    if (now >= session.expiresAt) {
      sessions.delete(sessionId)
    }
  }
}

// ==================================================
// SESSION MIDDLEWARE
// ==================================================

// --------------------------------------------------
// GET SESSION ID
// --------------------------------------------------

export function getSessionId(req) {
  // ----------------------------------------------
  // COOKIE
  // ----------------------------------------------

  const cookieHeader = req.headers.cookie

  if (typeof cookieHeader !== 'string') {
    return null
  }

  // ----------------------------------------------
  // PARSE COOKIES
  // ----------------------------------------------

  const cookies = cookieHeader
    .split(';')
    .map((cookie) => cookie.trim())

  // ----------------------------------------------
  // FIND SESSION
  // ----------------------------------------------

  const sessionCookie = cookies.find((cookie) =>
    cookie.startsWith('nexo_session=')
  )

  if (!sessionCookie) {
    return null
  }

  // ----------------------------------------------
  // VALUE
  // ----------------------------------------------

  const [, value] = sessionCookie.split('=')

  if (!value || !value.trim()) {
    return null
  }

  return value.trim()
}

// ==================================================
// REQUEST SESSION
// ==================================================

export function getRequestSession(req) {
  const sessionId = getSessionId(req)

  if (!sessionId) {
    return null
  }

  return getSession(sessionId)
}

// ==================================================
// SET SESSION COOKIE
// ==================================================

export function setSessionCookie(res, sessionId) {
  if (typeof sessionId !== 'string' || !sessionId.trim()) {
    throw new Error('O ID da sessão é obrigatório.')
  }

  // Em produção o front (Vercel) e o back (Render) são
  // cross-site: o cookie precisa de SameSite=None +
  // Secure para acompanhar as chamadas da API.
  const production = process.env.NODE_ENV === 'production'

  const cookie = [
    `nexo_session=${sessionId}`,
    'HttpOnly',
    'Path=/',
    production ? 'SameSite=None' : 'SameSite=Lax',
    `Max-Age=${Math.floor(SESSION_TTL / 1000)}`,
  ].join('; ')

  const secureCookie =
    process.env.NODE_ENV === 'production'
      ? `${cookie}; Secure`
      : cookie

  res.setHeader('Set-Cookie', secureCookie)
}

// ==================================================
// CLEAR SESSION COOKIE
// ==================================================

export function clearSessionCookie(res) {
  res.setHeader(
    'Set-Cookie',
    [
      'nexo_session=',
      'HttpOnly',
      'Path=/',
      process.env.NODE_ENV === 'production'
        ? 'SameSite=None'
        : 'SameSite=Lax',
      'Max-Age=0',
      ...(process.env.NODE_ENV === 'production'
        ? ['Secure']
        : []),
    ].join('; ')
  )
}

// ==================================================
// CLEANUP INTERVAL
// ==================================================

setInterval(cleanupSessions, 1000 * 60 * 60).unref()

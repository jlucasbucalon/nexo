// ==================================================
// NEXO USER
// AUTH API
// ==================================================

// ==================================================
// REQUEST HELPER
// ==================================================

import { apiUrl, API_CREDENTIALS } from './base.js'

async function request(url, options = {}) {
  const response = await fetch(apiUrl(url), {
    credentials: API_CREDENTIALS,
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })

  let data = null

  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const message =
      data?.error ||
      data?.message ||
      'Não foi possível concluir a solicitação.'

    throw new Error(message)
  }

  return data
}

// ==================================================
// GET CURRENT USER
// ==================================================

export async function getCurrentUser() {
  return request('/api/auth/me', {
    method: 'GET',
  })
}

// ==================================================
// REGISTER
// ==================================================

export async function registerUser({
  username,
  name,
  description,
  email,
  password,
}) {
  return request('/api/auth/register', {
    method: 'POST',

    body: JSON.stringify({
      username,
      name,
      description,
      email,
      password,
    }),
  })
}

// ==================================================
// LOGIN
// ==================================================

export async function loginUser({ email, password }) {
  return request('/api/auth/login', {
    method: 'POST',

    body: JSON.stringify({
      email,
      password,
    }),
  })
}

// ==================================================
// LOGOUT
// ==================================================

export async function logoutUser() {
  return request('/api/auth/logout', {
    method: 'POST',
  })
}

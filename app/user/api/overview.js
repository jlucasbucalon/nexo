// ==================================================
// NEXO USER
// API
// OVERVIEW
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
// GET OVERVIEW
// ==================================================

export async function getOverview() {
  return request('/api/user/overview', {
    method: 'GET',
  })
}

// ==================================================
// UPDATE OVERVIEW
// ==================================================

export async function updateOverview({
  name,
  username,
  meta,
  pageInit,
  animations,
} = {}) {
  return request('/api/user/overview', {
    method: 'PUT',

    body: JSON.stringify({
      name,
      username,
      meta,
      pageInit,
      animations,
    }),
  })
}

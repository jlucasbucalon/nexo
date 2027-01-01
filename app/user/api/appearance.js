// ==================================================
// NEXO USER
// APPEARANCE API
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
// GET APPEARANCE
// ==================================================

export async function getAppearance() {
  return request('/api/user/appearance', {
    method: 'GET',
  })
}

// ==================================================
// UPDATE APPEARANCE
// ==================================================

export async function updateAppearance(config) {
  if (
    !config ||
    typeof config !== 'object' ||
    Array.isArray(config)
  ) {
    throw new Error(
      'A configuração de aparência deve ser um objeto.'
    )
  }

  return request('/api/user/appearance', {
    method: 'PUT',
    body: JSON.stringify(config),
  })
}

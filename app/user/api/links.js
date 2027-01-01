// ==================================================
// NEXO USER
// LINKS API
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
// GET ALL LINKS
// ==================================================

export async function getLinks() {
  return request('/api/user/links', {
    method: 'GET',
  })
}

// ==================================================
// GET ONE LINK
// ==================================================

export async function getLink(id) {
  if (typeof id !== 'string' || !id.trim()) {
    throw new Error('O ID do link é obrigatório.')
  }

  return request(
    `/api/user/links/${encodeURIComponent(id)}`,
    {
      method: 'GET',
    }
  )
}

// ==================================================
// CREATE LINK
// ==================================================

export async function createLink({
  title,
  url,
  icon,
  enabled,
}) {
  return request('/api/user/links', {
    method: 'POST',

    body: JSON.stringify({
      title,
      url,
      icon,
      enabled,
    }),
  })
}

// ==================================================
// UPDATE LINK
// ==================================================

export async function updateLink(
  id,
  { title, url, icon, enabled }
) {
  if (typeof id !== 'string' || !id.trim()) {
    throw new Error('O ID do link é obrigatório.')
  }

  return request(
    `/api/user/links/${encodeURIComponent(id)}`,
    {
      method: 'PUT',

      body: JSON.stringify({
        title,
        url,
        icon,
        enabled,
      }),
    }
  )
}

// ==================================================
// DELETE LINK
// ==================================================

export async function deleteLink(id) {
  if (typeof id !== 'string' || !id.trim()) {
    throw new Error('O ID do link é obrigatório.')
  }

  return request(
    `/api/user/links/${encodeURIComponent(id)}`,
    {
      method: 'DELETE',
    }
  )
}

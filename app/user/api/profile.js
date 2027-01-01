// ==================================================
// NEXO USER
// PROFILE API
// ==================================================

// ==================================================
// REQUEST HELPER
// ==================================================

async function request(url, options = {}) {
  const response = await fetch(url, {
    credentials: 'same-origin',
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
// GET PROFILE
// ==================================================

export async function getProfile() {
  return request('/api/user/profile', {
    method: 'GET',
  })
}

// ==================================================
// UPDATE PROFILE
// ==================================================

export async function updateProfile({
  name,
  username,
  description,
}) {
  return request('/api/user/profile', {
    method: 'PUT',

    body: JSON.stringify({
      name,
      username,
      description,
    }),
  })
}

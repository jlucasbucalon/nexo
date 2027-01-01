// --------------------------------------------------
// VALIDATE CLIENT
// --------------------------------------------------

export function validateClientUsername(username) {
  // ------------------------------------------------
  // TYPE
  // ------------------------------------------------

  if (typeof username !== 'string') {
    return {
      valid: false,
      error: 'O nome do cliente deve ser um texto.',
    }
  }

  // ------------------------------------------------
  // NORMALIZE
  // ------------------------------------------------

  const value = username.trim()

  // ------------------------------------------------
  // REQUIRED
  // ------------------------------------------------

  if (!value) {
    return {
      valid: false,
      error: 'O nome do cliente é obrigatório.',
    }
  }

  // ------------------------------------------------
  // LENGTH
  // ------------------------------------------------

  if (value.length < 3 || value.length > 30) {
    return {
      valid: false,
      error:
        'O nome do cliente deve ter entre 3 e 30 caracteres.',
    }
  }

  // ------------------------------------------------
  // CHARACTERS
  // ------------------------------------------------

  if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
    return {
      valid: false,
      error:
        'O nome do cliente pode conter apenas letras, números, "_" e "-".',
    }
  }

  // ------------------------------------------------
  // SUCCESS
  // ------------------------------------------------

  return {
    valid: true,
    value,
  }
}

// --------------------------------------------------
// CLIENT DIRECTORY NAME
// --------------------------------------------------

export function resolveClientDirectory(username) {
  const result = validateClientUsername(username)

  if (!result.valid) {
    throw new Error(result.error)
  }

  return `@${result.value}`
}

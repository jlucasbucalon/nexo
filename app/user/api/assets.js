// ==================================================
// NEXO USER
// ASSETS API
// ==================================================

// ==================================================
// REQUEST
// ==================================================

import { apiUrl, API_CREDENTIALS } from './base.js'

async function request(url, options = {}) {
  const isFormData =
    typeof FormData !== 'undefined' &&
    options.body instanceof FormData

  const headers = {
    ...(options.headers || {}),
  }

  if (!isFormData) {
    headers['Content-Type'] = 'application/json'
  }

  const response = await fetch(apiUrl(url), {
    credentials: API_CREDENTIALS,
    ...options,
    headers,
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
// VALIDATION
// ==================================================

const ASSET_TYPES = new Set(['images', 'icons', 'media'])

function validateType(type) {
  if (typeof type !== 'string' || !ASSET_TYPES.has(type)) {
    throw new Error('Tipo de asset inválido.')
  }

  return type
}

// --------------------------------------------------
// ASSET NAME
// --------------------------------------------------
// O nome do asset representa o identificador da URL.
//
// Exemplos válidos:
// logo
// logo-principal
// instagram
// youtube_icon
// video01
//
// A extensão NÃO deve ser informada.
// A extensão será herdada do arquivo enviado.
// --------------------------------------------------

function validateName(name) {
  if (typeof name !== 'string' || !name.trim()) {
    throw new Error('O nome do asset é obrigatório.')
  }

  const value = name.trim()

  if (value.length > 80) {
    throw new Error(
      'O nome do asset deve ter no máximo 80 caracteres.'
    )
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
    throw new Error(
      'O nome do asset pode conter apenas letras, números, "_" e "-".'
    )
  }

  return value
}

// --------------------------------------------------
// FILE
// --------------------------------------------------

function validateFile(file) {
  if (
    typeof File === 'undefined' ||
    !(file instanceof File)
  ) {
    throw new Error('O arquivo selecionado é inválido.')
  }

  return file
}

// ==================================================
// LIST
// ==================================================

export async function listUserAssets(type) {
  validateType(type)

  const data = await request(
    `/api/user/assets/${encodeURIComponent(type)}`
  )

  return Array.isArray(data?.assets) ? data.assets : []
}

// ==================================================
// CREATE
// ==================================================

export async function uploadUserAsset(type, file, name) {
  validateType(type)

  const normalizedName = validateName(name)

  const normalizedFile = validateFile(file)

  const formData = new FormData()

  formData.append('name', normalizedName)

  formData.append(
    'file',
    normalizedFile,
    normalizedFile.name
  )

  const data = await request(
    `/api/user/assets/${encodeURIComponent(type)}`,
    {
      method: 'POST',
      body: formData,
    }
  )

  return data?.asset || null
}

// ==================================================
// REPLACE
// ==================================================

export async function replaceUserAsset(type, name, file) {
  validateType(type)

  const normalizedName = validateName(name)

  const normalizedFile = validateFile(file)

  const formData = new FormData()

  formData.append(
    'file',
    normalizedFile,
    normalizedFile.name
  )

  const data = await request(
    `/api/user/assets/${encodeURIComponent(type)}/${encodeURIComponent(normalizedName)}`,
    {
      method: 'PUT',
      body: formData,
    }
  )

  return data?.asset || null
}

// ==================================================
// DELETE
// ==================================================

export async function deleteUserAsset(type, name) {
  validateType(type)

  const normalizedName = validateName(name)

  return request(
    `/api/user/assets/${encodeURIComponent(type)}/${encodeURIComponent(normalizedName)}`,
    {
      method: 'DELETE',
    }
  )
}

// ==================================================
// COMPATIBILITY
// ==================================================

export async function getAssets(type) {
  return listUserAssets(type)
}

export async function createAsset({ type, name, file }) {
  return uploadUserAsset(type, file, name)
}

export async function replaceAsset({ type, name, file }) {
  return replaceUserAsset(type, name, file)
}

export async function deleteAsset({ type, name }) {
  return deleteUserAsset(type, name)
}

// ==================================================
// EXPORTS
// ==================================================

export { validateType, validateName }

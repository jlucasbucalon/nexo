// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import { readClientConfig } from '../config/index.js'

// --------------------------------------------------
// READ HOME LINKS
// --------------------------------------------------

export async function readClientLinks(clientRoot) {
  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------

  const config = await readClientConfig(clientRoot)

  // ----------------------------------------------
  // CHECK HOME
  // ----------------------------------------------

  if (
    !config.home ||
    typeof config.home !== 'object' ||
    Array.isArray(config.home)
  ) {
    return []
  }

  // ----------------------------------------------
  // CHECK LINKS
  // ----------------------------------------------

  if (!Array.isArray(config.home.links)) {
    return []
  }

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return config.home.links
    .filter(
      (link) =>
        link &&
        typeof link === 'object' &&
        !Array.isArray(link)
    )
    .map((link) => ({
      ...link,
    }))
}

// --------------------------------------------------
// READ SINGLE HOME LINK
// --------------------------------------------------

export async function readClientLink(clientRoot, linkId) {
  // ----------------------------------------------
  // VALIDATE ID
  // ----------------------------------------------

  if (typeof linkId !== 'string' || !linkId.trim()) {
    throw new Error('O ID do link é obrigatório.')
  }

  const id = linkId.trim()

  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------

  const config = await readClientConfig(clientRoot)

  // ----------------------------------------------
  // CHECK HOME
  // ----------------------------------------------

  if (
    !config.home ||
    typeof config.home !== 'object' ||
    Array.isArray(config.home)
  ) {
    throw new Error(`O link "${id}" não foi encontrado.`)
  }

  // ----------------------------------------------
  // CHECK LINKS
  // ----------------------------------------------

  if (!Array.isArray(config.home.links)) {
    throw new Error(`O link "${id}" não foi encontrado.`)
  }

  // ----------------------------------------------
  // FIND
  // ----------------------------------------------

  const link = config.home.links.find(
    (item) =>
      item && typeof item === 'object' && item.id === id
  )

  // ----------------------------------------------
  // CHECK LINK
  // ----------------------------------------------

  if (!link) {
    throw new Error(`O link "${id}" não foi encontrado.`)
  }

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return {
    ...link,
  }
}

// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import {
  readClientConfig,
  writeClientConfig,
} from '../config/index.js'

// --------------------------------------------------
// VALIDATE LINK
// --------------------------------------------------

function validateLink(link) {
  // ----------------------------------------------
  // TYPE
  // ----------------------------------------------

  if (
    !link ||
    typeof link !== 'object' ||
    Array.isArray(link)
  ) {
    throw new Error(
      'O link deve ser informado como um objeto.'
    )
  }

  // ----------------------------------------------
  // TITLE
  // ----------------------------------------------

  if (
    typeof link.title !== 'string' ||
    !link.title.trim()
  ) {
    throw new Error('O título do link é obrigatório.')
  }

  const title = link.title.trim()

  if (title.length > 100) {
    throw new Error(
      'O título do link deve ter no máximo 100 caracteres.'
    )
  }

  // ----------------------------------------------
  // URL
  // ----------------------------------------------

  if (typeof link.url !== 'string' || !link.url.trim()) {
    throw new Error('A URL do link é obrigatória.')
  }

  const url = link.url.trim()

  if (url.length > 2048) {
    throw new Error('A URL do link é muito longa.')
  }

  // ----------------------------------------------
  // RESULT
  // ----------------------------------------------

  return {
    id: typeof link.id === 'string' ? link.id.trim() : '',

    title,

    url,

    icon:
      typeof link.icon === 'string' ? link.icon.trim() : '',

    enabled: link.enabled !== false,
  }
}

// --------------------------------------------------
// VALIDATE LINKS
// --------------------------------------------------

function validateLinks(links) {
  // ----------------------------------------------
  // TYPE
  // ----------------------------------------------

  if (!Array.isArray(links)) {
    throw new Error(
      'Os links devem ser informados como uma lista.'
    )
  }

  // ----------------------------------------------
  // MAP
  // ----------------------------------------------

  return links.map((link, index) => {
    try {
      return validateLink(link)
    } catch (error) {
      throw new Error(
        `O link na posição ${index} é inválido: ${error.message}`
      )
    }
  })
}

// --------------------------------------------------
// ENSURE HOME
// --------------------------------------------------

function ensureHome(config) {
  if (
    !config.home ||
    typeof config.home !== 'object' ||
    Array.isArray(config.home)
  ) {
    config.home = {
      style: 'default',

      settings: {},

      links: [],
    }
  }

  return config.home
}

// --------------------------------------------------
// INITIALIZE HOME LINKS
// --------------------------------------------------

function ensureLinks(config) {
  const home = ensureHome(config)

  if (!Array.isArray(home.links)) {
    home.links = []
  }

  return home.links
}

// --------------------------------------------------
// WRITE ALL LINKS
// --------------------------------------------------

export async function writeClientLinks(clientRoot, links) {
  // ----------------------------------------------
  // VALIDATE
  // ----------------------------------------------

  const normalizedLinks = validateLinks(links)

  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------

  const config = await readClientConfig(clientRoot)

  // ----------------------------------------------
  // HOME
  // ----------------------------------------------

  const home = ensureHome(config)

  // ----------------------------------------------
  // UPDATE
  // ----------------------------------------------

  home.links = normalizedLinks

  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------

  await writeClientConfig(clientRoot, config)

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return normalizedLinks
}

// --------------------------------------------------
// WRITE SINGLE LINK
// --------------------------------------------------

export async function writeClientLink(clientRoot, link) {
  // ----------------------------------------------
  // VALIDATE
  // ----------------------------------------------

  const normalizedLink = validateLink(link)

  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------

  const config = await readClientConfig(clientRoot)

  // ----------------------------------------------
  // LINKS
  // ----------------------------------------------

  const links = ensureLinks(config)

  // ----------------------------------------------
  // ID
  // ----------------------------------------------

  let id = normalizedLink.id

  if (!id) {
    id = `link-${Date.now()}`
  }

  // ----------------------------------------------
  // CHECK DUPLICATE
  // ----------------------------------------------

  const exists = links.some(
    (item) => item && item.id === id
  )

  if (exists) {
    throw new Error(`O link "${id}" já existe.`)
  }

  // ----------------------------------------------
  // CREATE
  // ----------------------------------------------

  const newLink = {
    ...normalizedLink,
    id,
  }

  links.push(newLink)

  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------

  await writeClientConfig(clientRoot, config)

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return newLink
}

// --------------------------------------------------
// UPDATE SINGLE LINK
// --------------------------------------------------

export async function updateClientLink(
  clientRoot,
  linkId,
  value
) {
  // ----------------------------------------------
  // VALIDATE ID
  // ----------------------------------------------

  if (typeof linkId !== 'string' || !linkId.trim()) {
    throw new Error('O ID do link é obrigatório.')
  }

  const id = linkId.trim()

  // ----------------------------------------------
  // VALIDATE LINK
  // ----------------------------------------------

  const normalizedLink = validateLink({
    ...value,
    id,
  })

  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------

  const config = await readClientConfig(clientRoot)

  // ----------------------------------------------
  // LINKS
  // ----------------------------------------------

  const links = ensureLinks(config)

  // ----------------------------------------------
  // FIND
  // ----------------------------------------------

  const index = links.findIndex(
    (link) => link && link.id === id
  )

  if (index === -1) {
    throw new Error(`O link "${id}" não foi encontrado.`)
  }

  // ----------------------------------------------
  // UPDATE
  // ----------------------------------------------

  links[index] = normalizedLink

  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------

  await writeClientConfig(clientRoot, config)

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return normalizedLink
}

// --------------------------------------------------
// REMOVE SINGLE LINK
// --------------------------------------------------

export async function removeClientLink(clientRoot, linkId) {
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
  // LINKS
  // ----------------------------------------------

  const links = ensureLinks(config)

  // ----------------------------------------------
  // FIND
  // ----------------------------------------------

  const index = links.findIndex(
    (link) => link && link.id === id
  )

  if (index === -1) {
    throw new Error(`O link "${id}" não foi encontrado.`)
  }

  // ----------------------------------------------
  // REMOVE
  // ----------------------------------------------

  links.splice(index, 1)

  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------

  await writeClientConfig(clientRoot, config)

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return {
    id,
    removed: true,
  }
}

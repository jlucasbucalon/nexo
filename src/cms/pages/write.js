// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import {
  readClientConfig,
  writeClientConfig,
} from '../config/index.js'

// --------------------------------------------------
// VALIDATE PAGE
// --------------------------------------------------

function validatePage(page, index) {
  // ----------------------------------------------
  // OBJECT
  // ----------------------------------------------

  if (
    !page ||
    typeof page !== 'object' ||
    Array.isArray(page)
  ) {
    throw new Error(
      `A página na posição ${index} é inválida.`
    )
  }

  // ----------------------------------------------
  // ID
  // ----------------------------------------------

  if (typeof page.id !== 'string' || !page.id.trim()) {
    throw new Error(
      `A página na posição ${index} não possui um ID válido.`
    )
  }

  const id = page.id.trim()

  // ----------------------------------------------
  // TITLE
  // ----------------------------------------------

  if (
    typeof page.title !== 'string' ||
    !page.title.trim()
  ) {
    throw new Error(
      `A página na posição ${index} não possui um título válido.`
    )
  }

  const title = page.title.trim()

  // ----------------------------------------------
  // TYPE
  // ----------------------------------------------

  if (typeof page.type !== 'string' || !page.type.trim()) {
    throw new Error(
      `A página na posição ${index} não possui um tipo válido.`
    )
  }

  const type = page.type.trim()

  // ----------------------------------------------
  // STYLE
  // ----------------------------------------------

  if (
    typeof page.style !== 'string' ||
    !page.style.trim()
  ) {
    throw new Error(
      `A página na posição ${index} não possui um estilo válido.`
    )
  }

  const style = page.style.trim()

  // ----------------------------------------------
  // SETTINGS
  // ----------------------------------------------

  const settings =
    page.settings &&
    typeof page.settings === 'object' &&
    !Array.isArray(page.settings)
      ? structuredClone(page.settings)
      : {}

  // ----------------------------------------------
  // CONTENT
  // ----------------------------------------------

  const content =
    page.content &&
    typeof page.content === 'object' &&
    !Array.isArray(page.content)
      ? structuredClone(page.content)
      : {}

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return {
    ...structuredClone(page),

    id,

    title,

    type,

    style,

    settings,

    content,
  }
}

// --------------------------------------------------
// VALIDATE PAGES
// --------------------------------------------------

function validatePages(pages) {
  // ----------------------------------------------
  // ARRAY
  // ----------------------------------------------

  if (!Array.isArray(pages)) {
    throw new Error(
      'As páginas devem ser informadas como uma lista.'
    )
  }

  // ----------------------------------------------
  // VALIDATE ITEMS
  // ----------------------------------------------

  const normalizedPages = pages.map((page, index) =>
    validatePage(page, index)
  )

  // ----------------------------------------------
  // CHECK DUPLICATE IDS
  // ----------------------------------------------

  const ids = new Set()

  for (const page of normalizedPages) {
    if (ids.has(page.id)) {
      throw new Error(
        `A página "${page.id}" está duplicada.`
      )
    }

    ids.add(page.id)
  }

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return normalizedPages
}

// --------------------------------------------------
// WRITE CLIENT PAGES
// --------------------------------------------------

export async function writeClientPages(clientRoot, pages) {
  // ----------------------------------------------
  // VALIDATE
  // ----------------------------------------------

  const normalizedPages = validatePages(pages)

  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------

  const config = await readClientConfig(clientRoot)

  // ----------------------------------------------
  // UPDATE PAGES
  // ----------------------------------------------

  config.pages = normalizedPages

  // ----------------------------------------------
  // SAVE CONFIG
  // ----------------------------------------------

  await writeClientConfig(clientRoot, config)

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return normalizedPages
}

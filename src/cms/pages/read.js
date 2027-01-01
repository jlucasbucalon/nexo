//
// --------------------------------------------------
// IMPORTS
// --------------------------------------------------
//

import { readClientConfig } from '../config/index.js'

//
// --------------------------------------------------
// READ CLIENT PAGES
// --------------------------------------------------
//

export async function readClientPages(clientRoot) {
  //
  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------
  //

  const config = await readClientConfig(clientRoot)

  //
  // ----------------------------------------------
  // VALIDATE PAGES
  // ----------------------------------------------
  //

  if (!Array.isArray(config.pages)) {
    return []
  }

  //
  // ----------------------------------------------
  // NORMALIZE PAGES
  // ----------------------------------------------
  //

  return config.pages
    .filter(
      (page) =>
        page &&
        typeof page === 'object' &&
        !Array.isArray(page)
    )
    .map((page) => ({
      ...page,
    }))
}

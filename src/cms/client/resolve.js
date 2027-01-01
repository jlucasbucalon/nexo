//
// --------------------------------------------------
// IMPORTS
// --------------------------------------------------
//

import path from 'path'

import { validateClientUsername } from './validate.js'

//
// --------------------------------------------------
// RESOLVE CLIENT ROOT
// --------------------------------------------------
//

export function resolveClientRoot(clientRoot, username) {
  //
  // ----------------------------------------------
  // VALIDATE CLIENT ROOT
  // ----------------------------------------------
  //

  if (
    typeof clientRoot !== 'string' ||
    !clientRoot.trim()
  ) {
    throw new Error(
      'O diretório dos clientes é obrigatório.'
    )
  }

  //
  // ----------------------------------------------
  // VALIDATE USERNAME
  // ----------------------------------------------
  //

  const validation = validateClientUsername(username)

  if (!validation.valid) {
    throw new Error(validation.error)
  }

  //
  // ----------------------------------------------
  // RESOLVE
  // ----------------------------------------------
  //

  return path.join(clientRoot, `@${validation.value}`)
}

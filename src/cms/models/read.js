//
// --------------------------------------------------
// IMPORTS
// --------------------------------------------------
//

import { readClientConfig } from '../config/index.js'

//
// --------------------------------------------------
// READ ALL MODELS
// --------------------------------------------------
//

export async function readClientModels(clientRoot) {
  //
  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------
  //

  const config = await readClientConfig(clientRoot)

  //
  // ----------------------------------------------
  // VALIDATE MODELS
  // ----------------------------------------------
  //

  if (
    !config.models ||
    typeof config.models !== 'object' ||
    Array.isArray(config.models)
  ) {
    return {}
  }

  //
  // ----------------------------------------------
  // RETURN COPY
  // ----------------------------------------------
  //

  return {
    ...config.models,
  }
}

//
// --------------------------------------------------
// READ SINGLE MODEL
// --------------------------------------------------
//

export async function readClientModel(
  clientRoot,
  modelName
) {
  //
  // ----------------------------------------------
  // VALIDATE NAME
  // ----------------------------------------------
  //

  if (typeof modelName !== 'string' || !modelName.trim()) {
    throw new Error('O nome do modelo é obrigatório.')
  }

  //
  // ----------------------------------------------
  // READ MODELS
  // ----------------------------------------------
  //

  const models = await readClientModels(clientRoot)

  //
  // ----------------------------------------------
  // CHECK MODEL
  // ----------------------------------------------
  //

  if (
    !Object.prototype.hasOwnProperty.call(models, modelName)
  ) {
    throw new Error(
      `O modelo "${modelName}" não foi encontrado.`
    )
  }

  //
  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------
  //

  return models[modelName]
}

//
// --------------------------------------------------
// IMPORTS
// --------------------------------------------------
//

import {
  readClientConfig,
  writeClientConfig,
} from '../config/index.js'

//
// --------------------------------------------------
// VALIDATE MODEL NAME
// --------------------------------------------------
//

function validateModelName(modelName) {
  //
  // ----------------------------------------------
  // TYPE
  // ----------------------------------------------
  //

  if (typeof modelName !== 'string') {
    throw new Error('O nome do modelo deve ser um texto.')
  }

  //
  // ----------------------------------------------
  // TRIM
  // ----------------------------------------------
  //

  const name = modelName.trim()

  if (!name) {
    throw new Error('O nome do modelo é obrigatório.')
  }

  //
  // ----------------------------------------------
  // FORMAT
  // ----------------------------------------------
  //

  if (!/^[a-zA-Z0-9_-]+$/.test(name)) {
    throw new Error(
      'O nome do modelo pode conter apenas letras, números, "_" e "-".'
    )
  }

  //
  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------
  //

  return name
}

//
// --------------------------------------------------
// VALIDATE MODELS
// --------------------------------------------------
//

function validateModels(models) {
  //
  // ----------------------------------------------
  // TYPE
  // ----------------------------------------------
  //

  if (
    !models ||
    typeof models !== 'object' ||
    Array.isArray(models)
  ) {
    throw new Error(
      'Os modelos devem ser informados como um objeto.'
    )
  }

  return {
    ...models,
  }
}

//
// --------------------------------------------------
// WRITE ALL MODELS
// --------------------------------------------------
//

export async function writeClientModels(
  clientRoot,
  models
) {
  //
  // ----------------------------------------------
  // VALIDATE
  // ----------------------------------------------
  //

  const normalizedModels = validateModels(models)

  //
  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------
  //

  const config = await readClientConfig(clientRoot)

  //
  // ----------------------------------------------
  // UPDATE
  // ----------------------------------------------
  //

  config.models = normalizedModels

  //
  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------
  //

  await writeClientConfig(clientRoot, config)

  //
  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------
  //

  return normalizedModels
}

//
// --------------------------------------------------
// WRITE SINGLE MODEL
// --------------------------------------------------
//

export async function writeClientModel(
  clientRoot,
  modelName,
  value
) {
  //
  // ----------------------------------------------
  // VALIDATE NAME
  // ----------------------------------------------
  //

  const name = validateModelName(modelName)

  //
  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------
  //

  const config = await readClientConfig(clientRoot)

  //
  // ----------------------------------------------
  // INITIALIZE MODELS
  // ----------------------------------------------
  //

  if (
    !config.models ||
    typeof config.models !== 'object' ||
    Array.isArray(config.models)
  ) {
    config.models = {}
  }

  //
  // ----------------------------------------------
  // WRITE MODEL
  // ----------------------------------------------
  //

  config.models[name] = value

  //
  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------
  //

  await writeClientConfig(clientRoot, config)

  //
  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------
  //

  return value
}

//
// --------------------------------------------------
// REMOVE SINGLE MODEL
// --------------------------------------------------
//

export async function removeClientModel(
  clientRoot,
  modelName
) {
  //
  // ----------------------------------------------
  // VALIDATE NAME
  // ----------------------------------------------
  //

  const name = validateModelName(modelName)

  //
  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------
  //

  const config = await readClientConfig(clientRoot)

  //
  // ----------------------------------------------
  // CHECK MODELS
  // ----------------------------------------------
  //

  if (
    !config.models ||
    typeof config.models !== 'object' ||
    Array.isArray(config.models)
  ) {
    throw new Error(
      `O modelo "${name}" não foi encontrado.`
    )
  }

  //
  // ----------------------------------------------
  // CHECK MODEL
  // ----------------------------------------------
  //

  if (
    !Object.prototype.hasOwnProperty.call(
      config.models,
      name
    )
  ) {
    throw new Error(
      `O modelo "${name}" não foi encontrado.`
    )
  }

  //
  // ----------------------------------------------
  // REMOVE
  // ----------------------------------------------
  //

  delete config.models[name]

  //
  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------
  //

  await writeClientConfig(clientRoot, config)

  //
  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------
  //

  return {
    name,
    removed: true,
  }
}

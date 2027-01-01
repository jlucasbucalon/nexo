// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import fs from 'fs/promises'
import path from 'path'

// --------------------------------------------------
// WRITE CLIENT CONFIG
// --------------------------------------------------

export async function writeClientConfig(
  clientRoot,
  config
) {
  // ----------------------------------------------
  // VALIDATE CLIENT ROOT
  // ----------------------------------------------

  if (
    typeof clientRoot !== 'string' ||
    !clientRoot.trim()
  ) {
    throw new Error('O diretório do cliente é obrigatório.')
  }

  // ----------------------------------------------
  // VALIDATE CONFIG
  // ----------------------------------------------

  if (
    !config ||
    typeof config !== 'object' ||
    Array.isArray(config)
  ) {
    throw new Error(
      'A configuração do cliente deve ser um objeto JSON.'
    )
  }

  // ----------------------------------------------
  // RESOLVE CONFIG FILE
  // ----------------------------------------------

  const configFile = path.join(clientRoot, 'index.json')

  // ----------------------------------------------
  // SERIALIZE CONFIG
  // ----------------------------------------------

  let content

  try {
    content = JSON.stringify(config, null, 2)
  } catch (error) {
    throw new Error(
      `Não foi possível serializar a configuração: ${error.message}`
    )
  }

  // ----------------------------------------------
  // ENSURE CLIENT DIRECTORY
  // ----------------------------------------------

  try {
    await fs.mkdir(clientRoot, {
      recursive: true,
    })
  } catch (error) {
    throw new Error(
      `Não foi possível preparar o diretório do cliente: ${error.message}`
    )
  }

  // ----------------------------------------------
  // WRITE FILE
  // ----------------------------------------------

  try {
    await fs.writeFile(configFile, `${content}\n`, 'utf8')
  } catch (error) {
    throw new Error(
      `Não foi possível salvar o index.json: ${error.message}`
    )
  }

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return config
}

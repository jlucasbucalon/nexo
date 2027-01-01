// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import fs from 'fs/promises'
import path from 'path'

import { resolveClientRoot } from '../client/index.js'

// --------------------------------------------------
// READ CLIENT CONFIG
// --------------------------------------------------

export async function readClientConfig(
  clientRoot,
  username = null
) {
  // ----------------------------------------------
  // VALIDATE CLIENT ROOT
  // ----------------------------------------------

  if (
    typeof clientRoot !== 'string' ||
    !clientRoot.trim()
  ) {
    throw new Error(
      'O diretório dos clientes é obrigatório.'
    )
  }

  // ----------------------------------------------
  // RESOLVE CLIENT DIRECTORY
  // ----------------------------------------------

  let resolvedClientRoot = clientRoot

  if (username !== null && username !== undefined) {
    resolvedClientRoot = resolveClientRoot(
      clientRoot,
      username
    )
  }

  // ----------------------------------------------
  // RESOLVE CONFIG FILE
  // ----------------------------------------------

  const configFile = path.join(
    resolvedClientRoot,
    'index.json'
  )

  // ----------------------------------------------
  // CHECK FILE
  // ----------------------------------------------

  try {
    await fs.access(configFile)
  } catch {
    throw new Error(
      'Arquivo index.json do cliente não encontrado.'
    )
  }

  // ----------------------------------------------
  // READ FILE
  // ----------------------------------------------

  let content

  try {
    content = await fs.readFile(configFile, 'utf8')
  } catch (error) {
    throw new Error(
      `Não foi possível ler o index.json: ${error.message}`
    )
  }

  // ----------------------------------------------
  // EMPTY FILE
  // ----------------------------------------------

  if (!content.trim()) {
    throw new Error('O index.json do cliente está vazio.')
  }

  // ----------------------------------------------
  // PARSE JSON
  // ----------------------------------------------

  let config

  try {
    config = JSON.parse(content)
  } catch (error) {
    throw new Error(
      `O index.json contém JSON inválido: ${error.message}`
    )
  }

  // ----------------------------------------------
  // VALIDATE ROOT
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
  // RETURN
  // ----------------------------------------------

  return config
}

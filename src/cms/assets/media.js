//
// --------------------------------------------------
// IMPORTS
// --------------------------------------------------
//

import fs from 'fs/promises'
import path from 'path'

//
// --------------------------------------------------
// MEDIA DIRECTORY
// --------------------------------------------------
//

function resolveMediaDirectory(clientRoot) {
  if (
    typeof clientRoot !== 'string' ||
    !clientRoot.trim()
  ) {
    throw new Error('O diretório do cliente é obrigatório.')
  }

  return path.join(clientRoot, 'constant', 'midias')
}

//
// --------------------------------------------------
// LIST MEDIA
// --------------------------------------------------
//

export async function listClientMedia(clientRoot) {
  const mediaDirectory = resolveMediaDirectory(clientRoot)

  try {
    const entries = await fs.readdir(mediaDirectory, {
      withFileTypes: true,
    })

    return entries
      .filter((entry) => entry.isFile())
      .map((entry) => entry.name)
  } catch (error) {
    if (error.code === 'ENOENT') {
      return []
    }

    throw new Error(
      `Não foi possível listar as mídias: ${error.message}`
    )
  }
}

//
// --------------------------------------------------
// CHECK MEDIA
// --------------------------------------------------
//

export async function mediaExists(clientRoot, filename) {
  if (typeof filename !== 'string' || !filename.trim()) {
    return false
  }

  const mediaDirectory = resolveMediaDirectory(clientRoot)

  const mediaPath = path.join(mediaDirectory, filename)

  try {
    const stats = await fs.stat(mediaPath)

    return stats.isFile()
  } catch {
    return false
  }
}

//
// --------------------------------------------------
// REMOVE MEDIA
// --------------------------------------------------
//

export async function removeClientMedia(
  clientRoot,
  filename
) {
  if (typeof filename !== 'string' || !filename.trim()) {
    throw new Error('O nome da mídia é obrigatório.')
  }

  const mediaDirectory = resolveMediaDirectory(clientRoot)

  const mediaPath = path.join(mediaDirectory, filename)

  try {
    const stats = await fs.stat(mediaPath)

    if (!stats.isFile()) {
      throw new Error(
        'O arquivo informado não é uma mídia válida.'
      )
    }

    await fs.unlink(mediaPath)
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error('Mídia não encontrada.')
    }

    throw error
  }

  return {
    filename,
  }
}

//
// --------------------------------------------------
// IMPORTS
// --------------------------------------------------
//

import fs from 'fs/promises'
import path from 'path'

//
// --------------------------------------------------
// IMAGE DIRECTORY
// --------------------------------------------------
//

function resolveImagesDirectory(clientRoot) {
  if (
    typeof clientRoot !== 'string' ||
    !clientRoot.trim()
  ) {
    throw new Error('O diretório do cliente é obrigatório.')
  }

  return path.join(clientRoot, 'constant', 'images')
}

//
// --------------------------------------------------
// LIST IMAGES
// --------------------------------------------------
//

export async function listClientImages(clientRoot) {
  const imagesDirectory = resolveImagesDirectory(clientRoot)

  try {
    const entries = await fs.readdir(imagesDirectory, {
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
      `Não foi possível listar as imagens: ${error.message}`
    )
  }
}

//
// --------------------------------------------------
// CHECK IMAGE
// --------------------------------------------------
//

export async function imageExists(clientRoot, filename) {
  if (typeof filename !== 'string' || !filename.trim()) {
    return false
  }

  const imagesDirectory = resolveImagesDirectory(clientRoot)

  const imagePath = path.join(imagesDirectory, filename)

  try {
    const stats = await fs.stat(imagePath)

    return stats.isFile()
  } catch {
    return false
  }
}

//
// --------------------------------------------------
// REMOVE IMAGE
// --------------------------------------------------
//

export async function removeClientImage(
  clientRoot,
  filename
) {
  if (typeof filename !== 'string' || !filename.trim()) {
    throw new Error('O nome da imagem é obrigatório.')
  }

  const imagesDirectory = resolveImagesDirectory(clientRoot)

  const imagePath = path.join(imagesDirectory, filename)

  try {
    const stats = await fs.stat(imagePath)

    if (!stats.isFile()) {
      throw new Error(
        'O arquivo informado não é uma imagem válida.'
      )
    }

    await fs.unlink(imagePath)
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error('Imagem não encontrada.')
    }

    throw error
  }

  return {
    filename,
  }
}

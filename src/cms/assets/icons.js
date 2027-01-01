//
// --------------------------------------------------
// IMPORTS
// --------------------------------------------------
//

import fs from 'fs/promises'
import path from 'path'

//
// --------------------------------------------------
// ICON DIRECTORY
// --------------------------------------------------
//

function resolveIconsDirectory(clientRoot) {
  if (
    typeof clientRoot !== 'string' ||
    !clientRoot.trim()
  ) {
    throw new Error('O diretório do cliente é obrigatório.')
  }

  return path.join(clientRoot, 'constant', 'icons')
}

//
// --------------------------------------------------
// LIST ICONS
// --------------------------------------------------
//

export async function listClientIcons(clientRoot) {
  const iconsDirectory = resolveIconsDirectory(clientRoot)

  try {
    const entries = await fs.readdir(iconsDirectory, {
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
      `Não foi possível listar os ícones: ${error.message}`
    )
  }
}

//
// --------------------------------------------------
// CHECK ICON
// --------------------------------------------------
//

export async function iconExists(clientRoot, filename) {
  if (typeof filename !== 'string' || !filename.trim()) {
    return false
  }

  const iconsDirectory = resolveIconsDirectory(clientRoot)

  const iconPath = path.join(iconsDirectory, filename)

  try {
    const stats = await fs.stat(iconPath)

    return stats.isFile()
  } catch {
    return false
  }
}

//
// --------------------------------------------------
// REMOVE ICON
// --------------------------------------------------
//

export async function removeClientIcon(
  clientRoot,
  filename
) {
  if (typeof filename !== 'string' || !filename.trim()) {
    throw new Error('O nome do ícone é obrigatório.')
  }

  const iconsDirectory = resolveIconsDirectory(clientRoot)

  const iconPath = path.join(iconsDirectory, filename)

  try {
    const stats = await fs.stat(iconPath)

    if (!stats.isFile()) {
      throw new Error(
        'O arquivo informado não é um ícone válido.'
      )
    }

    await fs.unlink(iconPath)
  } catch (error) {
    if (error.code === 'ENOENT') {
      throw new Error('Ícone não encontrado.')
    }

    throw error
  }

  return {
    filename,
  }
}

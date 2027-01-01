// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import fs from 'fs/promises'
import path from 'path'

import {
  validateClientUsername,
  resolveClientDirectory,
} from './validate.js'

// --------------------------------------------------
// DEFAULT CLIENT CONFIG
// --------------------------------------------------

function createDefaultConfig({
  username,
  name,
  description,
}) {
  const displayName = name.trim()

  const normalizedDescription = description?.trim() || ''

  return {
    // ----------------------------------------------
    // META
    // ----------------------------------------------

    meta: {
      title: displayName,

      description: normalizedDescription,

      image: '',

      og: {
        type: 'website',

        url: '',
      },

      twitter: {
        card: 'summary_large_image',
      },
    },

    // ----------------------------------------------
    // PROFILE
    // ----------------------------------------------

    profile: {
      name: displayName,

      username: `@${username}`,

      description: normalizedDescription,

      image: '',
    },

    // ----------------------------------------------
    // HEADER
    // ----------------------------------------------

    header: {
      style: 'default',

      settings: {},
    },

    // ----------------------------------------------
    // MENU
    // ----------------------------------------------

    menu: {
      style: 'default',

      settings: {},
    },

    // ----------------------------------------------
    // HOME
    // ----------------------------------------------

    home: {
      style: 'default',

      settings: {},

      links: [],
    },

    // ----------------------------------------------
    // PAGES
    // ----------------------------------------------

    pages: [],

    // ----------------------------------------------
    // FOOTER
    // ----------------------------------------------

    footer: {
      style: 'default',

      settings: {},
    },

    // ----------------------------------------------
    // ANIMATIONS
    // ----------------------------------------------

    animations: {
      scroll: {
        enabled: true,

        mode: 'smooth',

        custom: {
          ease: 0.4,

          stepMin: 1,

          stepMax: 60,
        },
      },

      fade: {
        enabled: true,

        duration: 300,

        useTranslate: true,

        translateValue: '5px',
      },
    },

    // ----------------------------------------------
    // ASSETS
    // ----------------------------------------------

    assets: {
      images: {},

      icons: {},
    },

    // ----------------------------------------------
    // LOADING
    // ----------------------------------------------

    loading: {
      component: 'spinner',
    },
  }
}

// --------------------------------------------------
// ENSURE DIRECTORY
// --------------------------------------------------

async function ensureDirectory(directory) {
  await fs.mkdir(directory, {
    recursive: true,
  })
}

// --------------------------------------------------
// CREATE CLIENT
// --------------------------------------------------

export async function createClient({
  username,

  name,

  description,

  clientRoot,
}) {
  // ----------------------------------------------
  // VALIDATE USERNAME
  // ----------------------------------------------

  const validation = validateClientUsername(username)

  if (!validation.valid) {
    throw new Error(validation.error)
  }

  const normalizedUsername = validation.value

  // ----------------------------------------------
  // VALIDATE NAME
  // ----------------------------------------------

  if (typeof name !== 'string' || !name.trim()) {
    throw new Error('O nome é obrigatório.')
  }

  const normalizedName = name.trim()

  if (normalizedName.length > 60) {
    throw new Error(
      'O nome deve ter no máximo 60 caracteres.'
    )
  }

  // ----------------------------------------------
  // VALIDATE DESCRIPTION
  // ----------------------------------------------

  const normalizedDescription =
    typeof description === 'string'
      ? description.trim()
      : ''

  if (normalizedDescription.length > 160) {
    throw new Error(
      'A descrição deve ter no máximo 160 caracteres.'
    )
  }

  // ----------------------------------------------
  // CLIENT DIRECTORY
  // ----------------------------------------------

  const clientDirectory = resolveClientDirectory(
    normalizedUsername
  )

  // ----------------------------------------------
  // ROOT
  // ----------------------------------------------

  if (
    typeof clientRoot !== 'string' ||
    !clientRoot.trim()
  ) {
    throw new Error(
      'O diretório dos clientes não foi informado.'
    )
  }

  const clientsRoot = path.resolve(clientRoot)

  // ----------------------------------------------
  // CLIENT PATH
  // ----------------------------------------------

  const clientPath = path.join(clientsRoot, clientDirectory)

  // ----------------------------------------------
  // SECURITY
  // ----------------------------------------------

  const relativePath = path.relative(
    clientsRoot,
    clientPath
  )

  if (
    relativePath.startsWith('..') ||
    path.isAbsolute(relativePath)
  ) {
    throw new Error('Caminho do cliente inválido.')
  }

  // ----------------------------------------------
  // DUPLICATE
  // ----------------------------------------------

  try {
    await fs.access(clientPath)

    throw new Error(
      `O cliente "${clientDirectory}" já existe.`
    )
  } catch (error) {
    if (error?.code !== 'ENOENT') {
      throw error
    }
  }

  // ----------------------------------------------
  // DIRECTORIES
  // ----------------------------------------------

  const constantPath = path.join(clientPath, 'constant')

  const imagesPath = path.join(constantPath, 'images')

  const iconsPath = path.join(constantPath, 'icons')

  const midiasPath = path.join(constantPath, 'midias')

  await ensureDirectory(imagesPath)

  await ensureDirectory(iconsPath)

  await ensureDirectory(midiasPath)

  // ----------------------------------------------
  // CONFIG
  // ----------------------------------------------

  const config = createDefaultConfig({
    username: normalizedUsername,

    name: normalizedName,

    description: normalizedDescription,
  })

  const configPath = path.join(clientPath, 'index.json')

  await fs.writeFile(
    configPath,

    `${JSON.stringify(config, null, 2)}\n`,

    'utf8'
  )

  // ----------------------------------------------
  // RESULT
  // ----------------------------------------------

  return {
    username: normalizedUsername,

    name: normalizedName,

    description: normalizedDescription,

    client: clientDirectory,

    path: clientPath,

    files: {
      config: configPath,
    },

    directories: {
      constant: constantPath,

      images: imagesPath,

      icons: iconsPath,

      midias: midiasPath,
    },
  }
}

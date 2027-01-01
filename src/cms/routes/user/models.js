// ==================================================
// NEXO USER
// USER ROUTES
// MODELS
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import fs from 'fs/promises'
import path from 'path'

import {
  getAuthenticatedUser,
  sendAuthenticationError,
  isPlainObject,
  cloneObject,
} from './helpers.js'

// ==================================================
// PATHS
// ==================================================

// --------------------------------------------------
// RESOLVE MODELS ROOT
// --------------------------------------------------

export function resolveModelsRoot() {
  const projectRoot = path.resolve(process.cwd())

  return path.join(
    projectRoot,
    'src',
    'components',
    'models'
  )
}

// ==================================================
// MODEL MANIFEST
// ==================================================

// --------------------------------------------------
// READ MODEL MANIFEST
// --------------------------------------------------

export async function readModelManifest(category, model) {
  if (
    typeof category !== 'string' ||
    typeof model !== 'string' ||
    !category ||
    !model
  ) {
    return null
  }

  const modelPath = path.join(
    resolveModelsRoot(),
    category,
    model
  )

  const manifestPath = path.join(modelPath, 'index.json')

  try {
    const content = await fs.readFile(manifestPath, 'utf8')

    const manifest = JSON.parse(content)

    if (!isPlainObject(manifest)) {
      return null
    }

    return manifest
  } catch {
    return null
  }
}

// ==================================================
// MODEL CATEGORIES
// ==================================================

// --------------------------------------------------
// READ MODEL CATEGORIES
// --------------------------------------------------

export async function readModelCategories() {
  const modelsRoot = resolveModelsRoot()

  try {
    const entries = await fs.readdir(modelsRoot, {
      withFileTypes: true,
    })

    return entries
      .filter((entry) => entry.isDirectory())
      .map((entry) => entry.name)
      .sort()
  } catch {
    return []
  }
}

// ==================================================
// CATEGORY MODELS
// ==================================================

// --------------------------------------------------
// READ CATEGORY MODELS
// --------------------------------------------------

export async function readCategoryModels(category) {
  if (typeof category !== 'string' || !category) {
    return {}
  }

  const categoryPath = path.join(
    resolveModelsRoot(),
    category
  )

  let entries

  try {
    entries = await fs.readdir(categoryPath, {
      withFileTypes: true,
    })
  } catch {
    return {}
  }

  const models = {}

  for (const entry of entries) {
    if (!entry.isDirectory()) {
      continue
    }

    const model = entry.name

    const manifest = await readModelManifest(
      category,
      model
    )

    if (!manifest) {
      continue
    }

    models[model] = {
      category,
      model,
      component: `${category}-${model}`,

      title:
        typeof manifest.title === 'string'
          ? manifest.title
          : model,

      description:
        typeof manifest.description === 'string'
          ? manifest.description
          : '',

      appearance: isPlainObject(manifest.appearance)
        ? cloneObject(manifest.appearance)
        : {},
    }
  }

  return models
}

// ==================================================
// ALL MODELS
// ==================================================

// --------------------------------------------------
// READ AVAILABLE MODELS
// --------------------------------------------------

export async function readAvailableModels() {
  const categories = await readModelCategories()

  const result = {}

  for (const category of categories) {
    const models = await readCategoryModels(category)

    if (Object.keys(models).length) {
      result[category] = models
    }
  }

  return result
}

// ==================================================
// FIND MODEL
// ==================================================

// --------------------------------------------------
// FIND MODEL MANIFEST
// --------------------------------------------------

export async function findModelManifest(category, model) {
  return readModelManifest(category, model)
}

// ==================================================
// ROUTES
// ==================================================

// ==================================================
// REGISTER MODEL ROUTES
// ==================================================

// --------------------------------------------------
// REGISTER MODEL ROUTES
// --------------------------------------------------

export function registerModelRoutes(app) {
  // ==================================================
  // GET MODELS
  // ==================================================

  app.get('/api/user/models', async (req, res) => {
    try {
      // ------------------------------------------
      // AUTHENTICATION
      // ------------------------------------------

      const auth = await getAuthenticatedUser(req)

      if (!auth.authenticated || !auth.user) {
        return sendAuthenticationError(res)
      }

      // ------------------------------------------
      // MODELS
      // ------------------------------------------

      const models = await readAvailableModels()

      // ------------------------------------------
      // RESPONSE
      // ------------------------------------------

      return res.json({
        success: true,
        models,
      })
    } catch (error) {
      console.error('[USER MODELS GET]', error)

      return res.status(500).json({
        success: false,
        error: 'Não foi possível carregar os modelos.',
      })
    }
  })
}

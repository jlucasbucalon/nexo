// ==================================================
// NEXO USER
// USER ROUTES
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import { registerOverviewRoutes } from './overview.js'
import { registerProfileRoutes } from './profile.js'
import { registerAppearanceRoutes } from './appearance.js'
import { registerModelRoutes } from './models.js'
import { registerLinksRoutes } from './links.js'
import { registerAssetsRoutes } from './assets.js'

// ==================================================
// USER ROUTES
// ==================================================

export function registerUserRoutes(app, clientRoot) {
  registerOverviewRoutes(app, clientRoot)

  registerProfileRoutes(app, clientRoot)

  registerAppearanceRoutes(app, clientRoot)

  registerModelRoutes(app)

  registerLinksRoutes(app, clientRoot)

  registerAssetsRoutes(app, clientRoot)
}

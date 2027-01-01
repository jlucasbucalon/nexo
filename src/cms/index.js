// --------------------------------------------------
// CLIENT
// --------------------------------------------------

export {
  validateClientUsername,
  resolveClientDirectory,
} from './client/validate.js'

export { resolveClientRoot } from './client/resolve.js'

export { createClient } from './client/create.js'

// --------------------------------------------------
// CONFIG
// --------------------------------------------------

export {
  readClientConfig,
  writeClientConfig,
} from './config/index.js'

// --------------------------------------------------
// PAGES
// --------------------------------------------------

export {
  readClientPages,
  writeClientPages,
} from './pages/index.js'

// --------------------------------------------------
// ASSETS
// --------------------------------------------------

export {
  listClientImages,
  imageExists,
  removeClientImage,
} from './assets/images.js'

export {
  listClientIcons,
  iconExists,
  removeClientIcon,
} from './assets/icons.js'

export {
  listClientMedia,
  mediaExists,
  removeClientMedia,
} from './assets/media.js'

// --------------------------------------------------
// LINKS
// --------------------------------------------------

export {
  readClientLinks,
  readClientLink,
  writeClientLinks,
  writeClientLink,
  updateClientLink,
  removeClientLink,
} from './links/index.js'

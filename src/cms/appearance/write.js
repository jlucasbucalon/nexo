// ==================================================
// IMPORTS
// ==================================================

import {
  readClientConfig,
  writeClientConfig,
} from '../config/index.js'

// ==================================================
// HELPERS
// ==================================================

// --------------------------------------------------
// VALIDATE APPEARANCE
// --------------------------------------------------

function validateAppearance(appearance) {
  if (
    !appearance ||
    typeof appearance !== 'object' ||
    Array.isArray(appearance)
  ) {
    throw new Error('A aparência deve ser um objeto.')
  }

  return appearance
}

// --------------------------------------------------
// VALIDATE COMPONENT APPEARANCE
// --------------------------------------------------

function validateComponentAppearance(
  appearance,
  component
) {
  if (appearance[component] === undefined) {
    return {
      style: 'default',
      settings: {},
    }
  }

  const value = appearance[component]

  if (
    !value ||
    typeof value !== 'object' ||
    Array.isArray(value)
  ) {
    throw new Error(
      `A configuração de "${component}" deve ser um objeto.`
    )
  }

  const style =
    typeof value.style === 'string' && value.style.trim()
      ? value.style.trim()
      : 'default'

  const settings =
    value.settings &&
    typeof value.settings === 'object' &&
    !Array.isArray(value.settings)
      ? structuredClone(value.settings)
      : {}

  return {
    style,
    settings,
  }
}

// --------------------------------------------------
// VALIDATE ANIMATIONS
// --------------------------------------------------

function validateAnimations(animations) {
  if (animations === undefined) {
    return undefined
  }

  if (
    !animations ||
    typeof animations !== 'object' ||
    Array.isArray(animations)
  ) {
    throw new Error('As animações devem ser um objeto.')
  }

  return structuredClone(animations)
}

// ==================================================
// WRITE CLIENT APPEARANCE
// ==================================================

export async function writeClientAppearance(
  clientRoot,
  username,
  appearance
) {
  // ----------------------------------------------
  // VALIDATE APPEARANCE
  // ----------------------------------------------

  const validatedAppearance = validateAppearance(appearance)

  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------

  const config = await readClientConfig(
    clientRoot,
    username
  )

  // ----------------------------------------------
  // CLONE CONFIG
  // ----------------------------------------------

  const updatedConfig = structuredClone(config)

  // ==================================================
  // HEADER
  // ==================================================

  updatedConfig.header = validateComponentAppearance(
    validatedAppearance,
    'header'
  )

  // ==================================================
  // MENU
  // ==================================================

  updatedConfig.menu = validateComponentAppearance(
    validatedAppearance,
    'menu'
  )

  // ==================================================
  // HOME
  // ==================================================

  const currentHome =
    updatedConfig.home &&
    typeof updatedConfig.home === 'object' &&
    !Array.isArray(updatedConfig.home)
      ? updatedConfig.home
      : {}

  const homeAppearance = validateComponentAppearance(
    validatedAppearance,
    'home'
  )

  updatedConfig.home = {
    ...currentHome,
    style: homeAppearance.style,
    settings: homeAppearance.settings,
  }

  // ==================================================
  // BACKGROUND
  // ==================================================

  updatedConfig.background = validateComponentAppearance(
    validatedAppearance,
    'background'
  )

  // ==================================================
  // FOOTER
  // ==================================================

  updatedConfig.footer = validateComponentAppearance(
    validatedAppearance,
    'footer'
  )

  // ==================================================
  // ANIMATIONS
  // ==================================================

  const animations = validateAnimations(
    validatedAppearance.animations
  )

  if (animations !== undefined) {
    updatedConfig.animations = animations
  }

  // ==================================================
  // WRITE CONFIG
  // ==================================================

  await writeClientConfig(clientRoot, updatedConfig)

  // ==================================================
  // RETURN
  // ==================================================

  return {
    header: updatedConfig.header,

    menu: updatedConfig.menu,

    home: {
      style: updatedConfig.home.style,
      settings: updatedConfig.home.settings,
    },

    background: updatedConfig.background,

    footer: updatedConfig.footer,

    animations: updatedConfig.animations,
  }
}

// ==================================================
// IMPORTS
// ==================================================

import { readClientConfig } from '../config/index.js'

// ==================================================
// DEFAULTS
// ==================================================

// --------------------------------------------------
// DEFAULT HEADER
// --------------------------------------------------

function createDefaultHeader() {
  return {
    style: 'default',
    settings: {},
  }
}

// --------------------------------------------------
// DEFAULT MENU
// --------------------------------------------------

function createDefaultMenu() {
  return {
    style: 'default',
    settings: {},
  }
}

// --------------------------------------------------
// DEFAULT HOME
// --------------------------------------------------

function createDefaultHome() {
  return {
    style: 'default',
    settings: {},
  }
}

// --------------------------------------------------
// DEFAULT BACKGROUND
// --------------------------------------------------

function createDefaultBackground() {
  return {
    style: 'default',
    settings: {},
  }
}

// --------------------------------------------------
// DEFAULT FOOTER
// --------------------------------------------------

function createDefaultFooter() {
  return {
    style: 'default',
    settings: {},
  }
}

// --------------------------------------------------
// DEFAULT ANIMATIONS
// --------------------------------------------------

function createDefaultAnimations() {
  return {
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
  }
}

// ==================================================
// READ CLIENT APPEARANCE
// ==================================================

export async function readClientAppearance(
  clientRoot,
  username
) {
  // ----------------------------------------------
  // READ CONFIG
  // ----------------------------------------------

  const config = await readClientConfig(
    clientRoot,
    username
  )

  // ----------------------------------------------
  // HEADER
  // ----------------------------------------------

  const header =
    config?.header &&
    typeof config.header === 'object' &&
    !Array.isArray(config.header)
      ? {
          style:
            typeof config.header.style === 'string'
              ? config.header.style
              : 'default',

          settings:
            config.header.settings &&
            typeof config.header.settings === 'object' &&
            !Array.isArray(config.header.settings)
              ? {
                  ...config.header.settings,
                }
              : {},
        }
      : createDefaultHeader()

  // ----------------------------------------------
  // MENU
  // ----------------------------------------------

  const menu =
    config?.menu &&
    typeof config.menu === 'object' &&
    !Array.isArray(config.menu)
      ? {
          style:
            typeof config.menu.style === 'string'
              ? config.menu.style
              : 'default',

          settings:
            config.menu.settings &&
            typeof config.menu.settings === 'object' &&
            !Array.isArray(config.menu.settings)
              ? {
                  ...config.menu.settings,
                }
              : {},
        }
      : createDefaultMenu()

  // ----------------------------------------------
  // HOME
  // ----------------------------------------------

  const home =
    config?.home &&
    typeof config.home === 'object' &&
    !Array.isArray(config.home)
      ? {
          style:
            typeof config.home.style === 'string'
              ? config.home.style
              : 'default',

          settings:
            config.home.settings &&
            typeof config.home.settings === 'object' &&
            !Array.isArray(config.home.settings)
              ? {
                  ...config.home.settings,
                }
              : {},
        }
      : createDefaultHome()

  // ----------------------------------------------
  // BACKGROUND
  // ----------------------------------------------

  const background =
    config?.background &&
    typeof config.background === 'object' &&
    !Array.isArray(config.background)
      ? {
          style:
            typeof config.background.style === 'string'
              ? config.background.style
              : 'default',

          settings:
            config.background.settings &&
            typeof config.background.settings ===
              'object' &&
            !Array.isArray(config.background.settings)
              ? {
                  ...config.background.settings,
                }
              : {},
        }
      : createDefaultBackground()

  // ----------------------------------------------
  // FOOTER
  // ----------------------------------------------

  const footer =
    config?.footer &&
    typeof config.footer === 'object' &&
    !Array.isArray(config.footer)
      ? {
          style:
            typeof config.footer.style === 'string'
              ? config.footer.style
              : 'default',

          settings:
            config.footer.settings &&
            typeof config.footer.settings === 'object' &&
            !Array.isArray(config.footer.settings)
              ? {
                  ...config.footer.settings,
                }
              : {},
        }
      : createDefaultFooter()

  // ----------------------------------------------
  // ANIMATIONS
  // ----------------------------------------------

  const animations =
    config?.animations &&
    typeof config.animations === 'object' &&
    !Array.isArray(config.animations)
      ? {
          ...config.animations,
        }
      : createDefaultAnimations()

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return {
    header,
    menu,
    home,
    background,
    footer,
    animations,
  }
}

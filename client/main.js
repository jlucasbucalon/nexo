// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import {
  initAssets,
  applyAssets,
  setAssetMaps,
} from '../src/modules/core/utils.js'

import {
  showLoading,
  hideLoading,
} from '../src/modules/core/loading.js'

import { configureSheet } from '../src/modules/core/sheet.js'

import { updateHeadFromMeta } from '../src/modules/router/head.js'

import { createApp } from '../src/modules/lib/index.js'

// --------------------------------------------------
// THEME
// --------------------------------------------------

import '../src/modules/core/theme.js'

// --------------------------------------------------
// CLIENT
// --------------------------------------------------

async function loadClientConfig() {
  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined'
  ) {
    return null
  }

  const pathname = window.location.pathname

  const match = pathname.match(/^\/(@[^/]+)/)

  if (!match) {
    console.error(
      '[NEXO] Não foi possível identificar o cliente pela URL.'
    )

    return null
  }

  const client = match[1]

  // ------------------------------------------------
  // JSON
  // ------------------------------------------------

  const configUrl = `/${client}/index.json`

  try {
    const response = await fetch(configUrl, {
      cache: 'no-store',
    })

    if (!response.ok) {
      throw new Error(
        `HTTP ${response.status} ao carregar ${configUrl}`
      )
    }

    const json = await response.json()

    console.log(
      `[NEXO] Configuração carregada: ${client}/index.json`
    )

    return {
      client,
      ...json,
    }
  } catch (error) {
    console.error(
      `[NEXO] Não foi possível carregar a configuração do cliente "${client}".`,
      error
    )

    return null
  }
}

// --------------------------------------------------
// PAGE PATH
// --------------------------------------------------

function resolvePagePath(href) {
  if (typeof href !== 'string' || !href.trim()) {
    return ''
  }

  let path = href.trim()

  // ----------------------------------------------
  // REMOVE HASH
  // ----------------------------------------------

  if (path.startsWith('#')) {
    path = path.slice(1)
  }

  // ----------------------------------------------
  // NORMALIZE SLASH
  // ----------------------------------------------

  if (!path.startsWith('/')) {
    path = `/${path}`
  }

  // ----------------------------------------------
  // HOME
  // ----------------------------------------------

  if (path === '/' || path === '/home') {
    return '/home'
  }

  // ----------------------------------------------
  // SHARED PAGES
  // ----------------------------------------------

  return path
}

// --------------------------------------------------
// NORMALIZE ROUTES
// --------------------------------------------------

function normalizePages(pages = [], navbarItems = []) {
  if (!Array.isArray(pages)) {
    return []
  }

  return (
    pages

      // --------------------------------------------
      // SOMENTE PÁGINAS VÁLIDAS
      // --------------------------------------------

      .filter((item) => {
        return (
          item &&
          typeof item.path === 'string' &&
          item.path.trim() &&
          typeof item.page === 'string' &&
          item.page.trim()
        )
      })

      // --------------------------------------------
      // NORMALIZA
      // --------------------------------------------

      .map((item, index) => {
        const publicPath = resolvePagePath(item.path)

        if (!publicPath) {
          return null
        }

        // ------------------------------------------
        // PROCURA ITEM CORRESPONDENTE NO NAVBAR
        // ------------------------------------------

        const navbarItem = navbarItems.find((navItem) => {
          if (
            !navItem ||
            typeof navItem.href !== 'string'
          ) {
            return false
          }

          return (
            resolvePagePath(navItem.href) === publicPath
          )
        })

        // ------------------------------------------
        // COMPONENTES
        // ------------------------------------------

        const components = Array.isArray(
          navbarItem?.components
        )
          ? navbarItem.components
          : Array.isArray(item.components)
            ? item.components
            : []

        // ------------------------------------------
        // POSITION
        // ------------------------------------------

        const position = Number.isFinite(
          Number(navbarItem?.position)
        )
          ? Number(navbarItem.position)
          : index + 1

        // ------------------------------------------
        // PAGE ROUTE
        // ------------------------------------------

        return {
          type: navbarItem?.type || 'link',

          href: navbarItem?.href || `#${publicPath}`,

          tooltip:
            typeof navbarItem?.tooltip === 'string'
              ? navbarItem.tooltip
              : publicPath === '/home'
                ? 'Home'
                : publicPath,

          icon: navbarItem?.icon || null,

          navigation: navbarItem?.navigation || 'page',

          position,

          // ----------------------------------------
          // PUBLIC ROUTE
          // ----------------------------------------

          path: publicPath,

          // ----------------------------------------
          // PHYSICAL PAGE
          // ----------------------------------------

          page: item.page,

          // ----------------------------------------
          // PAGE COMPONENTS
          // ----------------------------------------

          components,
        }
      })

      // --------------------------------------------
      // REMOVE INVALID
      // --------------------------------------------

      .filter(Boolean)

      // --------------------------------------------
      // ORDENAÇÃO
      // --------------------------------------------

      .sort((a, b) => {
        if (a.position !== b.position) {
          return a.position - b.position
        }

        return a.tooltip.localeCompare(b.tooltip, 'pt-BR')
      })
  )
}

// --------------------------------------------------
// NORMALIZE ASSETS
// --------------------------------------------------

function normalizeAssets(client, assets = {}) {
  const imageMap = {}
  const iconMap = {}
  const mediaMap = {}

  // ==================================================
  // IMAGES
  // ==================================================

  for (const [name, image] of Object.entries(
    assets.images || {}
  )) {
    if (!image) {
      continue
    }

    const normalized = {
      ...image,
    }

    // ----------------------------------------------
    // SOURCE
    // ----------------------------------------------

    if (typeof image.src === 'string' && image.src.trim()) {
      normalized.src = `/${client}/constant/images/${image.src}`
    }

    // ----------------------------------------------
    // DARK
    // ----------------------------------------------

    if (
      typeof image.dark === 'string' &&
      image.dark.trim()
    ) {
      normalized.dark = `/${client}/constant/images/${image.dark}`
    }

    // ----------------------------------------------
    // RESPONSIVE SET
    // ----------------------------------------------

    if (image.set) {
      normalized.set = {
        ...image.set,
      }

      if (
        typeof image.set.src === 'string' &&
        image.set.src.trim()
      ) {
        normalized.set.src = `/${client}/constant/images/${image.set.src}`
      }

      if (
        typeof image.set.dark === 'string' &&
        image.set.dark.trim()
      ) {
        normalized.set.dark = `/${client}/constant/images/${image.set.dark}`
      }
    }

    imageMap[name] = normalized
  }

  // ==================================================
  // ICONS
  // ==================================================

  for (const [name, icon] of Object.entries(
    assets.icons || {}
  )) {
    if (!icon) {
      continue
    }

    // ----------------------------------------------
    // STRING
    // ----------------------------------------------
    //
    // Compatibilidade com:
    //
    // "about": "about.svg"
    //
    // Strings antigas são tratadas como MASK.
    //
    // ----------------------------------------------

    if (typeof icon === 'string') {
      iconMap[name] = {
        src: `/${client}/constant/icons/${icon}`,

        mode: 'mask',
      }

      continue
    }

    // ----------------------------------------------
    // OBJETO
    // ----------------------------------------------

    if (typeof icon === 'object') {
      const normalized = {
        ...icon,
      }

      // --------------------------------------------
      // SOURCE
      // --------------------------------------------

      if (typeof icon.src === 'string' && icon.src.trim()) {
        normalized.src = `/${client}/constant/icons/${icon.src}`
      } else if (
        typeof icon.url === 'string' &&
        icon.url.trim()
      ) {
        // ------------------------------------------
        // URL ABSOLUTA / EXTERNA
        // ------------------------------------------

        if (
          icon.url.startsWith('/') ||
          icon.url.startsWith('http://') ||
          icon.url.startsWith('https://')
        ) {
          normalized.url = icon.url
        } else {
          normalized.url = `/${client}/constant/icons/${icon.url}`
        }
      }

      // --------------------------------------------
      // MODE
      // --------------------------------------------
      //
      // color = preserva cores originais
      // mask  = currentColor / hover
      //
      // Qualquer valor desconhecido
      // volta para mask.
      //
      // --------------------------------------------

      normalized.mode =
        icon.mode === 'color' ? 'color' : 'mask'

      iconMap[name] = normalized

      continue
    }
  }

  // ==================================================
  // MEDIA
  // ==================================================

  for (const [name, media] of Object.entries(
    assets.media || {}
  )) {
    if (!media) {
      continue
    }

    const normalized = {
      ...media,
    }

    // ----------------------------------------------
    // SOURCE
    // ----------------------------------------------

    if (typeof media.src === 'string' && media.src.trim()) {
      normalized.src = `/${client}/constant/midias/${media.src}`
    }

    // ----------------------------------------------
    // URL
    // ----------------------------------------------

    if (typeof media.url === 'string' && media.url.trim()) {
      normalized.url = media.url.startsWith('/')
        ? media.url
        : `/${client}/constant/midias/${media.url}`
    }

    mediaMap[name] = normalized
  }

  return {
    imageMap,
    iconMap,
    mediaMap,
  }
}

// --------------------------------------------------
// RESOLVE FAVICON
// --------------------------------------------------

function resolveFavicon(meta = {}, iconMap = {}) {
  if (!meta || typeof meta !== 'object') {
    return meta
  }

  const favicon = meta.fiveicon

  if (typeof favicon !== 'string' || !favicon.trim()) {
    return favicon
  }

  const value = favicon.trim()

  // ----------------------------------------------
  // JÁ É UMA URL
  // ----------------------------------------------

  if (
    value.startsWith('/') ||
    value.startsWith('http://') ||
    value.startsWith('https://') ||
    value.startsWith('data:')
  ) {
    return value
  }

  // ----------------------------------------------
  // NOME DO ASSET
  // ----------------------------------------------
  //
  // Primeiro tenta exatamente o nome
  // armazenado no index.json.
  //
  // ----------------------------------------------

  const exactIcon = iconMap[value]

  if (exactIcon && typeof exactIcon.src === 'string') {
    return exactIcon.src
  }

  // ----------------------------------------------
  // COMPATIBILIDADE COM EXTENSÃO
  // ----------------------------------------------

  const nameWithoutExtension = value.replace(
    /\.[^/.]+$/,
    ''
  )

  const iconWithoutExtension = iconMap[nameWithoutExtension]

  if (
    iconWithoutExtension &&
    typeof iconWithoutExtension.src === 'string'
  ) {
    return iconWithoutExtension.src
  }

  // ----------------------------------------------
  // NÃO ENCONTROU
  // ----------------------------------------------

  console.warn(
    `[NEXO] Favicon "${value}" não foi encontrado nos assets de ícones.`
  )

  return value
}

// --------------------------------------------------
// BOOTSTRAP CLIENT
// --------------------------------------------------

async function bootstrapClient() {
  // ------------------------------------------------
  // SSR SAFETY
  // ------------------------------------------------

  if (
    typeof window === 'undefined' ||
    typeof document === 'undefined'
  ) {
    return
  }

  // ------------------------------------------------
  // SHOW LOADING
  // ------------------------------------------------

  showLoading()

  // ------------------------------------------------
  // PREVENT DUPLICATE BOOTSTRAP
  // ------------------------------------------------

  if (window.__nexoClientInitialized) {
    hideLoading()

    return
  }

  // ------------------------------------------------
  // ROOT
  // ------------------------------------------------

  const root =
    document.getElementById('children') ||
    document.getElementById('app')

  if (!root) {
    console.error(
      '[NEXO] Root da aplicação não encontrado.'
    )

    hideLoading()

    return
  }

  // ------------------------------------------------
  // LOAD CLIENT
  // ------------------------------------------------

  const clientConfig = await loadClientConfig()

  if (!clientConfig) {
    hideLoading()

    return
  }

  // ------------------------------------------------
  // CLIENT DATA
  // ------------------------------------------------

  const {
    client,
    config = {},
    models = {},
    animations = {},
    assets = {},
    navbar = {},
    pages = [],
  } = clientConfig

  // ------------------------------------------------
  // NORMALIZE ASSETS
  // ------------------------------------------------

  const { imageMap, iconMap, mediaMap } = normalizeAssets(
    client,
    assets
  )

  // ------------------------------------------------
  // PROFILE META
  // ------------------------------------------------

  const normalizedMeta = {
    ...(clientConfig.meta || {}),
  }

  normalizedMeta.fiveicon = resolveFavicon(
    normalizedMeta,
    iconMap
  )

  updateHeadFromMeta(normalizedMeta)

  // ------------------------------------------------
  // CLIENT CONFIG
  // ------------------------------------------------

  window.__nexoClientConfig = clientConfig

  // ------------------------------------------------
  // NAVBAR ITEMS
  // ------------------------------------------------

  const navbarProps = navbar?.props || {}

  const navbarItems = Array.isArray(navbarProps.items)
    ? navbarProps.items
    : []

  // ------------------------------------------------
  // NORMALIZE PAGES
  // ------------------------------------------------

  const childrens = normalizePages(pages, navbarItems)

  console.log('[NEXO] Rotas registradas:', childrens)

  // ------------------------------------------------
  // RUNTIME CONFIG
  // ------------------------------------------------

  const runtimeConfig = {
    ...config,

    // ----------------------------------------------
    // MODELS
    // ----------------------------------------------

    models,

    // ----------------------------------------------
    // NAVBAR
    // ----------------------------------------------

    navbar: {
      ...navbar,

      props: {
        ...navbarProps,

        items: navbarItems,
      },
    },

    // ----------------------------------------------
    // PAGES
    // ----------------------------------------------

    pages: childrens,
  }

  // ------------------------------------------------
  // MARK INITIALIZATION
  // ------------------------------------------------

  window.__nexoClientInitialized = true

  // ------------------------------------------------
  // ASSETS
  // ------------------------------------------------

  setAssetMaps({
    imageMap,
    iconMap,
    mediaMap,
  })

  initAssets()

  // ------------------------------------------------
  // ANIMATIONS
  // ------------------------------------------------

  configureSheet(animations)

  // ------------------------------------------------
  // SPA PAGE LOADED
  // ------------------------------------------------

  function handlePageLoaded(event) {
    const container = event.detail?.root || root

    if (
      !container ||
      typeof container.querySelectorAll !== 'function'
    ) {
      return
    }

    // ----------------------------------------------
    // ASSETS
    // ----------------------------------------------

    try {
      applyAssets(container)
    } catch (error) {
      console.warn('[NEXO] applyAssets falhou:', error)
    }
  }

  document.addEventListener(
    'spa:pageLoaded',
    handlePageLoaded
  )

  // ------------------------------------------------
  // SPA READY
  // ------------------------------------------------

  function handleReady(event) {
    const container = event.detail?.root || root

    if (!container) {
      return
    }

    hideLoading()
  }

  document.addEventListener('spa:ready', handleReady)

  // ------------------------------------------------
  // APP SPA
  // ------------------------------------------------

  const app = createApp({
    childrens,

    config: runtimeConfig,

    root,

    client,
  })

  // ------------------------------------------------
  // MOUNT
  // ------------------------------------------------

  await app.mount()

  // ------------------------------------------------
  // READY
  // ------------------------------------------------

  console.log(`[NEXO] Client "${client}" hydrated ✅`)
}

// --------------------------------------------------
// AUTO START
// --------------------------------------------------

if (typeof window !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener(
      'DOMContentLoaded',
      bootstrapClient,
      {
        once: true,
      }
    )
  } else {
    bootstrapClient()
  }
}

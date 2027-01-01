// --------------------------------------------------
// ENV DETECTION (SSR SAFE)
// --------------------------------------------------

const isBrowser = typeof window !== 'undefined'
const isDOM = isBrowser && typeof document !== 'undefined'

// --------------------------------------------------
// STATE GLOBAL
// --------------------------------------------------

let imageMap = {}
let linkMap = {}
let iconMap = {}
let mediaMap = {}

// --------------------------------------------------
// HELPERS
// --------------------------------------------------

function getTheme() {
  if (!isDOM) {
    return 'light'
  }

  return document.documentElement.dataset.theme || 'light'
}

function getWidth() {
  return isBrowser ? window.innerWidth : 1024
}

function debounce(fn, delay = 150) {
  let timer = null

  return (...args) => {
    clearTimeout(timer)

    timer = setTimeout(() => {
      fn(...args)
    }, delay)
  }
}

function getElements(root, selector) {
  if (!isDOM || !root) {
    return []
  }

  const elements = []

  if (root.nodeType === 1 && root.matches?.(selector)) {
    elements.push(root)
  }

  if (typeof root.querySelectorAll === 'function') {
    elements.push(...root.querySelectorAll(selector))
  }

  return elements
}

// ==================================================
// SETUP DOS MAPAS
// ==================================================

export function setAssetMaps(maps = {}) {
  imageMap = maps.imageMap || {}
  linkMap = maps.linkMap || {}
  iconMap = maps.iconMap || {}
  mediaMap = maps.mediaMap || {}

  if (!isDOM) {
    return
  }

  applyAssets(document)
}

// ==================================================
// IMAGES
// ==================================================

function resolveImage(cfg) {
  if (!cfg?.src) {
    return ''
  }

  const theme = getTheme()
  const width = getWidth()
  const isDark = theme === 'dark'

  // ------------------------------------------------
  // RESPONSIVE
  // ------------------------------------------------

  if (cfg.set) {
    const okMin =
      !cfg.set.minWidth || width >= cfg.set.minWidth

    const okMax =
      !cfg.set.maxWidth || width <= cfg.set.maxWidth

    if (okMin && okMax) {
      return isDark && cfg.set.dark
        ? cfg.set.dark
        : cfg.set.src
    }
  }

  // ------------------------------------------------
  // DARK
  // ------------------------------------------------

  return isDark && cfg.dark ? cfg.dark : cfg.src
}

function applyImages(root = document) {
  if (!isDOM) {
    return
  }

  const elements = getElements(root, '[data-image]')

  elements.forEach((img) => {
    const cfg = imageMap[img.dataset.image]

    if (!cfg) {
      return
    }

    const src = resolveImage(cfg)

    if (!src) {
      return
    }

    if (img.getAttribute('src') !== src) {
      img.setAttribute('src', src)
    }

    if (cfg.srcset) {
      img.srcset = cfg.srcset
    }

    if (cfg.sizes) {
      img.sizes = cfg.sizes
    }
  })
}

// ==================================================
// LINKS
// ==================================================

function applyLinks(root = document) {
  if (!isDOM) {
    return
  }

  const elements = getElements(root, '[data-link]')

  elements.forEach((el) => {
    const cfg = linkMap[el.dataset.link]

    if (!cfg?.href) {
      return
    }

    const href = String(cfg.href).trim()

    if (!href || href.startsWith('javascript:')) {
      return
    }

    el.href = href

    if (cfg.target) {
      el.target = cfg.target
    }

    if (cfg.rel) {
      el.rel = cfg.rel
    } else if (el.target === '_blank') {
      el.rel = 'noopener noreferrer'
    }

    if (cfg.download) {
      el.setAttribute(
        'download',
        cfg.download === true ? '' : cfg.download
      )
    }
  })
}

// ==================================================
// ICON SYSTEM
// ==================================================
//
// Existem três comportamentos:
//
// 1. MASK
//
// iconMap:
//
// {
//   settings: {
//     src: '/icons/settings.svg',
//     mode: 'mask'
//   }
// }
//
// Resultado:
//
// mask + currentColor + hover
//
//
//
// 2. COLOR
//
// iconMap:
//
// {
//   about: {
//     src: '/icons/about.svg',
//     mode: 'color'
//   }
// }
//
// Resultado:
//
// <img>
//
// Preserva as cores originais do SVG.
//
//
//
// 3. THEMED / FIXED
//
// "icon": {
//   "light": "home",
//   "dark": "home2"
// }
//
// Resultado:
//
// light -> home
// dark  -> home2
//
// Usa <img> e não responde a
// currentColor/color/hover.
//
// ==================================================

// --------------------------------------------------
// RESOLVE ICON CONFIG
// --------------------------------------------------

function resolveIconConfig(value) {
  // ------------------------------------------------
  // STRING
  // ------------------------------------------------

  if (typeof value === 'string') {
    return {
      name: value,
      themed: false,
    }
  }

  // ------------------------------------------------
  // OBJETO
  // ------------------------------------------------

  if (value && typeof value === 'object') {
    const theme = getTheme()

    const name = theme === 'dark' ? value.dark : value.light

    if (typeof name !== 'string' || !name) {
      return null
    }

    return {
      name,
      themed: true,
    }
  }

  return null
}

// --------------------------------------------------
// RESOLVE ICON SOURCE
// --------------------------------------------------

function resolveIconSource(name) {
  if (!name) {
    return null
  }

  const cfg = iconMap[name]

  if (!cfg) {
    return null
  }

  // ------------------------------------------------
  // MAPA ANTIGO / STRING
  // ------------------------------------------------
  //
  // Exemplo:
  //
  // about: '/icons/about.svg'
  //
  // Compatibilidade:
  // string = mask
  //
  // ------------------------------------------------

  if (typeof cfg === 'string') {
    return {
      src: cfg,
      mode: 'mask',
    }
  }

  // ------------------------------------------------
  // OBJETO
  // ------------------------------------------------

  if (typeof cfg === 'object') {
    let src = ''

    if (typeof cfg.src === 'string') {
      src = cfg.src
    } else if (typeof cfg.url === 'string') {
      src = cfg.url
    }

    if (!src) {
      return null
    }

    // ------------------------------------------------
    // MODE
    // ------------------------------------------------

    const mode = cfg.mode === 'color' ? 'color' : 'mask'

    return {
      src,
      mode,
    }
  }

  return null
}

// ==================================================
// ICON STYLE CLEANUP
// ==================================================

// --------------------------------------------------
// CLEAR ICON IMAGE
// --------------------------------------------------

function clearIconImage(el) {
  const img = el.querySelector(':scope > img.nexo-icon')

  if (img) {
    img.remove()
  }
}

// ==================================================
// NORMALIZE ICON MASK
// ==================================================

function useMaskIcon(el, src) {
  // ------------------------------------------------
  // REMOVE IMG
  // ------------------------------------------------

  clearIconImage(el)

  // ------------------------------------------------
  // REMOVE ESTADOS FIXOS
  // ------------------------------------------------

  el.removeAttribute('data-icon-fixed')

  el.removeAttribute('data-icon-themed')

  el.removeAttribute('data-icon-mode')

  // ------------------------------------------------
  // RESTAURA CONTROLE DO CSS
  // ------------------------------------------------

  el.style.removeProperty('background-color')

  el.style.removeProperty('background')

  el.style.removeProperty('background-image')

  el.style.removeProperty('mask')

  el.style.removeProperty('-webkit-mask')

  el.style.removeProperty('filter')

  el.style.removeProperty('opacity')

  el.style.removeProperty('transform')

  // ------------------------------------------------
  // ICON URL
  // ------------------------------------------------

  el.style.setProperty('--icon-url', `url("${src}")`)
}

// ==================================================
// ICON COLOR
// ==================================================
//
// Usa <img>.
//
// Preserva:
//
// - múltiplas cores
// - gradientes
// - fills
// - strokes
// - transparência
// - cores internas do SVG
//
// ==================================================

function useColorIcon(el, src) {
  // ------------------------------------------------
  // MARCA
  // ------------------------------------------------

  el.setAttribute('data-icon-mode', 'color')

  el.removeAttribute('data-icon-fixed')

  el.removeAttribute('data-icon-themed')

  // ------------------------------------------------
  // DESATIVA MASK
  // ------------------------------------------------

  el.style.setProperty('--icon-url', 'none', 'important')

  el.style.setProperty('mask', 'none', 'important')

  el.style.setProperty('-webkit-mask', 'none', 'important')

  // ------------------------------------------------
  // DESATIVA BACKGROUND
  // ------------------------------------------------

  el.style.setProperty(
    'background',
    'transparent',
    'important'
  )

  el.style.setProperty(
    'background-color',
    'transparent',
    'important'
  )

  el.style.setProperty(
    'background-image',
    'none',
    'important'
  )

  // ------------------------------------------------
  // PROCURA IMG
  // ------------------------------------------------

  let img = el.querySelector(':scope > img.nexo-icon')

  // ------------------------------------------------
  // CRIA IMG
  // ------------------------------------------------

  if (!img) {
    img = document.createElement('img')

    img.className = 'nexo-icon'

    img.alt = el.getAttribute('aria-label') || ''

    img.draggable = false

    img.setAttribute(
      'aria-hidden',
      el.hasAttribute('aria-label') ? 'false' : 'true'
    )

    el.appendChild(img)
  }

  // ------------------------------------------------
  // SRC
  // ------------------------------------------------

  if (img.getAttribute('src') !== src) {
    img.setAttribute('src', src)
  }

  // ------------------------------------------------
  // IMG BASE
  // ------------------------------------------------

  img.style.display = 'block'
  img.style.width = '100%'
  img.style.height = '100%'
  img.style.objectFit = 'contain'
  img.style.objectPosition = 'center'
  img.style.pointerEvents = 'none'

  // ------------------------------------------------
  // REMOVE BACKGROUND
  // ------------------------------------------------

  img.style.setProperty('background', 'none', 'important')

  img.style.setProperty(
    'background-color',
    'transparent',
    'important'
  )

  img.style.setProperty(
    'background-image',
    'none',
    'important'
  )

  // ------------------------------------------------
  // REMOVE MASK
  // ------------------------------------------------

  img.style.setProperty('mask', 'none', 'important')

  img.style.setProperty('-webkit-mask', 'none', 'important')

  // ------------------------------------------------
  // PRESERVA A IMAGEM ORIGINAL
  // ------------------------------------------------

  img.style.setProperty('filter', 'none', 'important')

  img.style.setProperty('opacity', '1', 'important')
}

// ==================================================
// ICON THEMED / FIXED
// ==================================================

function useThemedIcon(el, src) {
  // ------------------------------------------------
  // MARCA
  // ------------------------------------------------

  el.setAttribute('data-icon-mode', 'fixed')

  el.setAttribute('data-icon-fixed', 'true')

  el.setAttribute('data-icon-themed', 'true')

  // ------------------------------------------------
  // DESATIVA MASK
  // ------------------------------------------------

  el.style.setProperty('--icon-url', 'none', 'important')

  el.style.setProperty('mask', 'none', 'important')

  el.style.setProperty('-webkit-mask', 'none', 'important')

  // ------------------------------------------------
  // DESATIVA BACKGROUND
  // ------------------------------------------------

  el.style.setProperty(
    'background',
    'transparent',
    'important'
  )

  el.style.setProperty(
    'background-color',
    'transparent',
    'important'
  )

  el.style.setProperty(
    'background-image',
    'none',
    'important'
  )

  // ------------------------------------------------
  // BLOQUEIA EFEITOS DO HOST
  // ------------------------------------------------

  el.style.setProperty('filter', 'none', 'important')

  el.style.setProperty('opacity', '1', 'important')

  el.style.setProperty('transform', 'none', 'important')

  // ------------------------------------------------
  // PROCURA IMG
  // ------------------------------------------------

  let img = el.querySelector(':scope > img.nexo-icon')

  // ------------------------------------------------
  // CRIA IMG
  // ------------------------------------------------

  if (!img) {
    img = document.createElement('img')

    img.className = 'nexo-icon'

    img.alt = el.getAttribute('aria-label') || ''

    img.draggable = false

    img.setAttribute(
      'aria-hidden',
      el.hasAttribute('aria-label') ? 'false' : 'true'
    )

    el.appendChild(img)
  }

  // ------------------------------------------------
  // SRC
  // ------------------------------------------------

  if (img.getAttribute('src') !== src) {
    img.setAttribute('src', src)
  }

  // ------------------------------------------------
  // IMG BASE
  // ------------------------------------------------

  img.style.display = 'block'
  img.style.width = '100%'
  img.style.height = '100%'
  img.style.objectFit = 'contain'
  img.style.objectPosition = 'center'
  img.style.pointerEvents = 'none'

  // ------------------------------------------------
  // BLOQUEIA BACKGROUND
  // ------------------------------------------------

  img.style.setProperty('background', 'none', 'important')

  img.style.setProperty(
    'background-color',
    'transparent',
    'important'
  )

  img.style.setProperty(
    'background-image',
    'none',
    'important'
  )

  // ------------------------------------------------
  // BLOQUEIA MASK
  // ------------------------------------------------

  img.style.setProperty('mask', 'none', 'important')

  img.style.setProperty('-webkit-mask', 'none', 'important')

  // ------------------------------------------------
  // BLOQUEIA FILTRO
  // ------------------------------------------------

  img.style.setProperty('filter', 'none', 'important')

  img.style.setProperty('opacity', '1', 'important')
}

// ==================================================
// ICON ELEMENT
// ==================================================

if (isBrowser && typeof HTMLElement !== 'undefined') {
  class IconElement extends HTMLElement {
    // ----------------------------------------------
    // CONNECTED
    // ----------------------------------------------

    connectedCallback() {
      if (!isDOM) {
        return
      }

      this.render()
    }

    // ----------------------------------------------
    // RENDER
    // ----------------------------------------------

    render() {
      // --------------------------------------------
      // DATA ICON
      // --------------------------------------------

      const rawValue = this.dataset.icon

      if (!rawValue) {
        return
      }

      // --------------------------------------------
      // INTERPRETA JSON
      // --------------------------------------------

      let iconValue = rawValue

      if (rawValue.trim().startsWith('{')) {
        try {
          iconValue = JSON.parse(rawValue)
        } catch {
          iconValue = rawValue
        }
      }

      // --------------------------------------------
      // RESOLVE CONFIG
      // --------------------------------------------

      const resolved = resolveIconConfig(iconValue)

      if (!resolved) {
        return
      }

      // --------------------------------------------
      // RESOLVE ICON MAP
      // --------------------------------------------

      const icon = resolveIconSource(resolved.name)

      if (!icon?.src) {
        return
      }

      // --------------------------------------------
      // GUARDA DADOS
      // --------------------------------------------

      this.dataset.iconName = resolved.name

      this.dataset.src = icon.src

      // --------------------------------------------
      // THEMED / FIXED
      // --------------------------------------------

      if (resolved.themed) {
        useThemedIcon(this, icon.src)

        return
      }

      // --------------------------------------------
      // COLOR
      // --------------------------------------------

      if (icon.mode === 'color') {
        useColorIcon(this, icon.src)

        return
      }

      // --------------------------------------------
      // MASK
      // --------------------------------------------

      useMaskIcon(this, icon.src)
    }
  }

  // ----------------------------------------------
  // CUSTOM ELEMENT
  // ----------------------------------------------

  if (!customElements.get('my-icon')) {
    customElements.define('my-icon', IconElement)
  }
}

// ==================================================
// APPLY ICONS
// ==================================================

function applyIcons(root = document) {
  if (!isDOM) {
    return
  }

  const elements = getElements(root, 'my-icon[data-icon]')

  elements.forEach((el) => {
    if (typeof el.render === 'function') {
      el.render()
    }
  })
}

// ==================================================
// MEDIA
// ==================================================

function resolveMedia(cfg) {
  if (!cfg) {
    return ''
  }

  if (typeof cfg === 'string') {
    return cfg
  }

  if (typeof cfg.src === 'string') {
    return cfg.src
  }

  if (typeof cfg.url === 'string') {
    return cfg.url
  }

  return ''
}

function applyMedia(root = document) {
  if (!isDOM) {
    return
  }

  const elements = getElements(root, '[data-media]')

  elements.forEach((el) => {
    const key = el.dataset.media

    if (!key) {
      return
    }

    const cfg = mediaMap[key]

    if (!cfg) {
      return
    }

    const src = resolveMedia(cfg)

    if (!src) {
      return
    }

    // ------------------------------------------------
    // ELEMENTOS MEDIA DIRETOS
    // ------------------------------------------------

    const tag = el.tagName.toLowerCase()

    if (tag === 'video' || tag === 'audio') {
      if (el.getAttribute('src') !== src) {
        el.setAttribute('src', src)

        if (typeof el.load === 'function') {
          el.load()
        }
      }

      return
    }

    // ------------------------------------------------
    // SOURCE
    // ------------------------------------------------

    if (tag === 'source') {
      if (el.getAttribute('src') !== src) {
        el.setAttribute('src', src)

        const parent = el.parentElement

        if (parent && typeof parent.load === 'function') {
          parent.load()
        }
      }

      return
    }

    // ------------------------------------------------
    // OUTROS ELEMENTOS
    // ------------------------------------------------

    if (el.getAttribute('src') !== src) {
      el.setAttribute('src', src)
    }
  })
}

// ==================================================
// APPLY UNIFICADO
// ==================================================

export function applyAssets(root = document) {
  if (!isDOM) {
    return
  }

  applyImages(root)
  applyLinks(root)
  applyIcons(root)
  applyMedia(root)
}

// ==================================================
// OBSERVER SPA
// ==================================================

let assetsObserver = null

export function observeAssets(id = 'children') {
  if (!isDOM) {
    return
  }

  const el = document.getElementById(id)

  if (!el) {
    return
  }

  if (assetsObserver) {
    assetsObserver.disconnect()
  }

  assetsObserver = new MutationObserver(() => {
    applyAssets(el)
  })

  assetsObserver.observe(el, {
    childList: true,
    subtree: true,
  })

  // ------------------------------------------------
  // APLICA IMEDIATAMENTE
  // ------------------------------------------------

  applyAssets(el)
}

// ==================================================
// REACTIVE SYSTEM
// ==================================================

let reactiveInitialized = false

function setupReactive() {
  if (!isBrowser || !isDOM || reactiveInitialized) {
    return
  }

  reactiveInitialized = true

  // ------------------------------------------------
  // RESIZE
  // ------------------------------------------------

  window.addEventListener(
    'resize',
    debounce(() => {
      applyAssets()
    }, 200)
  )

  // ------------------------------------------------
  // THEME
  // ------------------------------------------------

  const themeObserver = new MutationObserver(() => {
    applyAssets()
  })

  themeObserver.observe(document.documentElement, {
    attributes: true,
    attributeFilter: ['data-theme'],
  })
}

// ==================================================
// INIT
// ==================================================

let initialized = false

export function initAssets() {
  if (!isDOM || initialized) {
    return
  }

  initialized = true

  // ------------------------------------------------
  // PRIMEIRA APLICAÇÃO
  // ------------------------------------------------

  applyAssets()

  // ------------------------------------------------
  // OBSERVER SPA
  // ------------------------------------------------

  observeAssets()

  // ------------------------------------------------
  // SISTEMA REATIVO
  // ------------------------------------------------

  setupReactive()
}

// ==================================================
// TOOLTIP SYSTEM
// ==================================================

if (isBrowser) {
  let tooltip = null
  let current = null
  let timer = null
  let pointerId = null
  let start = null

  // ----------------------------------------------
  // CLEAR
  // ----------------------------------------------

  const clear = () => {
    if (timer) {
      clearTimeout(timer)

      timer = null
      pointerId = null
      start = null
    }
  }

  // ----------------------------------------------
  // HIDE
  // ----------------------------------------------

  const hide = () => {
    if (tooltip) {
      tooltip.remove()

      tooltip = null
      current = null
    }
  }

  // ----------------------------------------------
  // SHOW
  // ----------------------------------------------

  const show = (el) => {
    if (!el) {
      return
    }

    tooltip?.remove()

    tooltip = document.createElement('div')

    tooltip.className = 'tooltip-global'

    tooltip.textContent = el.dataset.tooltip || ''

    document.body.appendChild(tooltip)

    const rect = el.getBoundingClientRect()

    tooltip.style.top = rect.top + 'px'

    tooltip.style.left = rect.left + rect.width / 2 + 'px'

    requestAnimationFrame(() => {
      tooltip?.classList.add('show')
    })

    current = el
  }

  // ----------------------------------------------
  // POINTER OVER
  // ----------------------------------------------

  document.addEventListener('pointerover', (event) => {
    if (event.pointerType === 'touch') {
      return
    }

    const el = event.target.closest?.('[data-tooltip]')

    if (!el || el === current) {
      return
    }

    show(el)
  })

  // ----------------------------------------------
  // POINTER OUT
  // ----------------------------------------------

  document.addEventListener('pointerout', (event) => {
    if (event.pointerType === 'touch') {
      return
    }

    const el = event.target.closest?.('[data-tooltip]')

    if (!el || el !== current) {
      return
    }

    hide()
  })

  // ----------------------------------------------
  // POINTER DOWN
  // ----------------------------------------------

  document.addEventListener(
    'pointerdown',
    (event) => {
      if (event.pointerType !== 'touch') {
        return
      }

      const el = event.target.closest?.('[data-tooltip]')

      if (!el) {
        return
      }

      start = {
        x: event.clientX,
        y: event.clientY,
      }

      pointerId = event.pointerId

      timer = setTimeout(() => {
        show(el)

        clear()
      }, 450)
    },
    {
      passive: true,
    }
  )

  // ----------------------------------------------
  // POINTER MOVE
  // ----------------------------------------------

  document.addEventListener('pointermove', (event) => {
    if (!timer || event.pointerId !== pointerId || !start) {
      return
    }

    const dx = event.clientX - start.x

    const dy = event.clientY - start.y

    if (Math.hypot(dx, dy) > 10) {
      clear()
    }
  })

  // ----------------------------------------------
  // POINTER UP
  // ----------------------------------------------

  document.addEventListener('pointerup', clear)

  // ----------------------------------------------
  // POINTER CANCEL
  // ----------------------------------------------

  document.addEventListener('pointercancel', clear)

  // ----------------------------------------------
  // SCROLL
  // ----------------------------------------------

  window.addEventListener('scroll', hide)

  // ----------------------------------------------
  // RESIZE
  // ----------------------------------------------

  window.addEventListener('resize', hide)
}

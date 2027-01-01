// ==================================================
// IMPORTS
// ==================================================

import { loadPage } from './loader.js'
import { handleNavigation } from './navigation.js'

// ==================================================
// SHARED PAGE MAP
// ==================================================
//
// Rota pública       Arquivo físico
//
// /sobre             /client/pages/about.html
// /trabalhos         /client/pages/work.html
// /hobbies           /client/pages/hobby.html
// /galeria           /client/pages/gallery.html
//
// O loader recebe apenas o nome lógico da página.
// Ele transforma isso em:
//
// /client/pages/{page}.html
//
// ==================================================

const SHARED_PAGES = {
  '/sobre': 'about',
  '/trabalhos': 'work',
  '/hobbies': 'hobby',
  '/galeria': 'gallery',
}

// ==================================================
// CREATE ROUTER
// ==================================================

export function createRouter({
  childrens = [],
  config = {},
  root,
  client,
}) {
  // ==================================================
  // NORMALIZE HASH
  // ==================================================

  function normalizeHash(hash) {
    if (typeof hash !== 'string' || !hash.trim()) {
      return '#/home'
    }

    let value = hash.trim()

    // ----------------------------------------------
    // ADD #
    // ----------------------------------------------

    if (!value.startsWith('#')) {
      value = `#${value}`
    }

    // ----------------------------------------------
    // VALIDATE HASH
    // ----------------------------------------------

    if (!value.startsWith('#/')) {
      return '#/home'
    }

    // ----------------------------------------------
    // REMOVE TRAILING SLASH
    // ----------------------------------------------

    if (value.length > 2 && value.endsWith('/')) {
      value = value.slice(0, -1)
    }

    return value
  }

  // ==================================================
  // FIND ROUTE
  // ==================================================

  function findRoute(hash) {
    const normalizedHash = normalizeHash(hash)

    return childrens.find((route) => {
      if (!route || typeof route.href !== 'string') {
        return false
      }

      return normalizeHash(route.href) === normalizedHash
    })
  }

  // ==================================================
  // RESOLVE INITIAL ROUTE
  // ==================================================

  function resolveInitialRoute() {
    const initial = config?.pageInit

    if (typeof initial !== 'string' || !initial.trim()) {
      return '#/home'
    }

    let path = initial.trim()

    // ----------------------------------------------
    // REMOVE HASH
    // ----------------------------------------------

    if (path.startsWith('#')) {
      path = path.slice(1)
    }

    // ----------------------------------------------
    // ADD SLASH
    // ----------------------------------------------

    if (!path.startsWith('/')) {
      path = `/${path}`
    }

    return `#${path}`
  }

  // ==================================================
  // RESOLVE PAGE PATH
  // ==================================================
  //
  // Converte a rota pública no nome que o loader
  // deve utilizar.
  //
  // /sobre      -> about
  // /trabalhos  -> work
  // /hobbies    -> hobby
  // /galeria    -> gallery
  //
  // /home       -> home
  //
  // ==================================================

  function resolvePagePath(path) {
    if (typeof path !== 'string' || !path.trim()) {
      return null
    }

    let cleanPath = path.trim()

    // ----------------------------------------------
    // REMOVE HASH
    // ----------------------------------------------

    if (cleanPath.startsWith('#')) {
      cleanPath = cleanPath.slice(1)
    }

    // ----------------------------------------------
    // ADD SLASH
    // ----------------------------------------------

    if (!cleanPath.startsWith('/')) {
      cleanPath = `/${cleanPath}`
    }

    // ----------------------------------------------
    // REMOVE TRAILING SLASH
    // ----------------------------------------------

    if (cleanPath.length > 1 && cleanPath.endsWith('/')) {
      cleanPath = cleanPath.slice(0, -1)
    }

    // ----------------------------------------------
    // HOME
    // ----------------------------------------------

    if (cleanPath === '/' || cleanPath === '/home') {
      return '/home'
    }

    // ----------------------------------------------
    // SHARED PAGE
    // ----------------------------------------------

    if (SHARED_PAGES[cleanPath]) {
      return SHARED_PAGES[cleanPath]
    }

    // ----------------------------------------------
    // UNKNOWN
    // ----------------------------------------------

    return null
  }

  // ==================================================
  // LOAD ROUTE
  // ==================================================

  async function resolveRoute() {
    // ==================================================
    // ENVIRONMENT
    // ==================================================

    if (
      typeof window === 'undefined' ||
      typeof document === 'undefined'
    ) {
      return false
    }

    // ==================================================
    // ROOT
    // ==================================================

    if (!root) {
      console.error(
        '[SPA] Root da aplicação não encontrado.'
      )

      return false
    }

    // ==================================================
    // CLIENT
    // ==================================================

    if (typeof client !== 'string' || !client.trim()) {
      console.error(
        '[SPA] Cliente da aplicação não informado.'
      )

      return false
    }

    // ==================================================
    // HASH
    // ==================================================

    let hash = window.location.hash

    // ==================================================
    // INITIAL ROUTE
    // ==================================================

    if (!hash) {
      hash = resolveInitialRoute()

      window.history.replaceState(null, '', hash)
    }

    // ==================================================
    // NORMALIZE
    // ==================================================

    hash = normalizeHash(hash)

    // ==================================================
    // PATH
    // ==================================================

    const path = hash.slice(1)

    console.log('[SPA] Resolvendo rota:', hash)

    // ==================================================
    // FIND ROUTE
    // ==================================================

    const foundRoute = findRoute(hash)

    // ==================================================
    // HOME
    // ==================================================
    //
    // IMPORTANTE:
    //
    // Se a Home existir na navbar, usamos o objeto
    // original da rota.
    //
    // Isso preserva:
    //
    // components
    // props
    // icon
    // tooltip
    // position
    // etc.
    //
    // ==================================================

    if (path === '/' || path === '/home') {
      let homeRoute

      if (foundRoute) {
        homeRoute = {
          ...foundRoute,

          href: '#/home',

          page: '/home',

          components: Array.isArray(foundRoute.components)
            ? foundRoute.components
            : [],
        }
      } else {
        homeRoute = {
          type: 'link',

          href: '#/home',

          tooltip: 'Home',

          icon: null,

          navigation: 'page',

          position: 1,

          page: '/home',

          components: [],
        }
      }

      console.log('[SPA] Home encontrada:', homeRoute)

      console.log(
        '[SPA] Components da Home:',
        homeRoute.components
      )

      return await loadPage({
        client,

        pagePath: '/home',

        root,

        page: homeRoute,
      })
    }

    // ==================================================
    // ROUTE NOT FOUND
    // ==================================================

    if (!foundRoute) {
      console.warn(`[SPA] Rota não encontrada: ${path}`)

      root.innerHTML = `
        <p>
          Página não encontrada.
        </p>
      `

      document.dispatchEvent(
        new CustomEvent('spa:error', {
          detail: {
            client,

            page: path,

            root,

            error: new Error(
              `Rota não encontrada: ${path}`
            ),
          },
        })
      )

      return false
    }

    // ==================================================
    // RESOLVE PHYSICAL PAGE
    // ==================================================

    const physicalPage = resolvePagePath(path)

    if (!physicalPage) {
      console.error(
        `[SPA] Não foi possível resolver o arquivo físico da rota: ${path}`
      )

      root.innerHTML = `
        <p>
          Página não encontrada.
        </p>
      `

      document.dispatchEvent(
        new CustomEvent('spa:error', {
          detail: {
            client,

            page: path,

            root,

            error: new Error(
              `Página não encontrada: ${path}`
            ),
          },
        })
      )

      return false
    }

    // ==================================================
    // NORMALIZE PAGE
    // ==================================================
    //
    // Preserva TODOS os dados da rota.
    //
    // Apenas substituímos "page" pelo nome físico
    // que será utilizado pelo loader.
    //
    // ==================================================

    const page = {
      ...foundRoute,

      page: physicalPage,

      components: Array.isArray(foundRoute.components)
        ? foundRoute.components
        : [],
    }

    // ==================================================
    // DEBUG
    // ==================================================

    console.log('[SPA] Rota encontrada:', {
      href: page.href,

      publicPage: path,

      physicalPage: page.page,

      components: page.components,
    })

    // ==================================================
    // LOAD PAGE
    // ==================================================

    return await loadPage({
      client,

      pagePath: page.page,

      root,

      page,
    })
  }

  // ==================================================
  // INIT
  // ==================================================

  function init() {
    if (
      typeof window === 'undefined' ||
      typeof document === 'undefined'
    ) {
      return
    }

    // ----------------------------------------------
    // NAVIGATION
    // ----------------------------------------------

    handleNavigation(resolveRoute)

    // ----------------------------------------------
    // HASH CHANGE
    // ----------------------------------------------

    window.addEventListener('hashchange', resolveRoute)

    // ----------------------------------------------
    // INITIAL ROUTE
    // ----------------------------------------------

    resolveRoute()
  }

  // ==================================================
  // API
  // ==================================================

  return {
    init,
    resolveRoute,
  }
}

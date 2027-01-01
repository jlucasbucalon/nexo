// --------------------------------------------------
// IMPORTS
// --------------------------------------------------

import { applyFade } from '../core/sheet.js'

import { reexecuteScripts } from './scripts.js'

import { updateHeadFromHTML } from './head.js'

// --------------------------------------------------
// SHARED PAGE MAP
// --------------------------------------------------

const sharedPages = {
  sobre: 'about',
  trabalhos: 'work',
  hobbies: 'hobby',
  galeria: 'gallery',
}

// --------------------------------------------------
// NORMALIZE CLIENT
// --------------------------------------------------

function normalizeClient(client) {
  if (typeof client !== 'string' || !client.trim()) {
    throw new Error(
      '[SPA] Cliente da aplicação não informado.'
    )
  }

  let value = client.trim()

  value = value.replace(/^\/+/, '').replace(/\/+$/, '')

  if (!value.startsWith('@')) {
    throw new Error(`[SPA] Cliente inválido: ${client}`)
  }

  return value
}

// --------------------------------------------------
// NORMALIZE PAGE PATH
// --------------------------------------------------

function normalizePagePath(pagePath) {
  if (typeof pagePath !== 'string' || !pagePath.trim()) {
    throw new Error(
      '[SPA] Caminho da página não informado.'
    )
  }

  let value = pagePath.trim()

  // ----------------------------------------------
  // REMOVE HASH
  // ----------------------------------------------

  if (value.startsWith('#')) {
    value = value.slice(1)
  }

  // ----------------------------------------------
  // REMOVE QUERY
  // ----------------------------------------------

  const queryIndex = value.indexOf('?')

  if (queryIndex !== -1) {
    value = value.slice(0, queryIndex)
  }

  // ----------------------------------------------
  // REMOVE HASH RESTANTE
  // ----------------------------------------------

  const hashIndex = value.indexOf('#')

  if (hashIndex !== -1) {
    value = value.slice(0, hashIndex)
  }

  // ----------------------------------------------
  // REMOVE LEADING SLASHES
  // ----------------------------------------------

  value = value.replace(/^\/+/, '')

  // ----------------------------------------------
  // REMOVE PAGES/
  // ----------------------------------------------

  if (value.startsWith('pages/')) {
    value = value.slice('pages/'.length)
  }

  // ----------------------------------------------
  // REMOVE PAGE/
  // ----------------------------------------------

  if (value.startsWith('page/')) {
    value = value.slice('page/'.length)
  }

  // ----------------------------------------------
  // REMOVE .HTML
  // ----------------------------------------------

  if (value.toLowerCase().endsWith('.html')) {
    value = value.slice(0, -'.html'.length)
  }

  // ----------------------------------------------
  // REMOVE TRAILING SLASHES
  // ----------------------------------------------

  value = value.replace(/\/+$/, '')

  // ----------------------------------------------
  // VALIDATE
  // ----------------------------------------------

  if (!value) {
    throw new Error('[SPA] Caminho da página inválido.')
  }

  return value
}

// --------------------------------------------------
// RESOLVE PAGE URL
// --------------------------------------------------

function resolvePageUrl(client, pagePath) {
  // ----------------------------------------------
  // CLIENT
  // ----------------------------------------------

  const cleanClient = normalizeClient(client)

  // ----------------------------------------------
  // PAGE
  // ----------------------------------------------

  const cleanPath = normalizePagePath(pagePath)

  // ----------------------------------------------
  // HOME
  // ----------------------------------------------

  /*
   *
   * Home é específica de cada cliente.
   *
   * /home
   *   ↓
   * /@cliente/home.html
   *
   */

  if (cleanPath === 'home') {
    return new URL(
      `/${cleanClient}/home.html`,
      document.baseURI
    ).href
  }

  // ----------------------------------------------
  // SHARED PAGE
  // ----------------------------------------------

  /*
   *
   * Páginas compartilhadas:
   *
   * /sobre
   *   ↓
   * /client/pages/about.html
   *
   * /trabalhos
   *   ↓
   * /client/pages/work.html
   *
   * /hobbies
   *   ↓
   * /client/pages/hobby.html
   *
   * /galeria
   *   ↓
   * /client/pages/gallery.html
   *
   */

  const sharedPage = sharedPages[cleanPath]

  if (sharedPage) {
    return new URL(
      `/client/pages/${sharedPage}.html`,
      document.baseURI
    ).href
  }

  // ----------------------------------------------
  // GENERIC SHARED PAGE
  // ----------------------------------------------

  /*
   *
   * Permite também:
   *
   * /contato
   *   ↓
   * /client/pages/contato.html
   *
   */

  return new URL(
    `/client/pages/${cleanPath}.html`,
    document.baseURI
  ).href
}

// --------------------------------------------------
// LOAD PAGE
// --------------------------------------------------

export async function loadPage({
  client,
  pagePath,
  root,
  page = null,
}) {
  // ----------------------------------------------
  // DOCUMENT
  // ----------------------------------------------

  if (typeof document === 'undefined') {
    return false
  }

  // ----------------------------------------------
  // ROOT
  // ----------------------------------------------

  if (!root) {
    console.error('[SPA] Root da página não encontrado.')

    return false
  }

  let pageUrl = null

  try {
    // --------------------------------------------
    // RESOLVE URL
    // --------------------------------------------

    pageUrl = resolvePageUrl(client, pagePath)

    console.log('[SPA] Carregando página:', pageUrl)

    // --------------------------------------------
    // FETCH
    // --------------------------------------------

    const response = await fetch(pageUrl, {
      cache: 'no-store',
    })

    // --------------------------------------------
    // HTTP ERROR
    // --------------------------------------------

    if (!response.ok) {
      throw new Error(
        `HTTP ${response.status} ao carregar ${pageUrl}`
      )
    }

    // --------------------------------------------
    // HTML
    // --------------------------------------------

    const html = await response.text()

    if (!html.trim()) {
      throw new Error(
        `A página ${pageUrl} retornou um documento vazio.`
      )
    }

    // --------------------------------------------
    // UPDATE HEAD
    // --------------------------------------------

    try {
      updateHeadFromHTML(html, pagePath)
    } catch (error) {
      console.warn(
        '[SPA] Não foi possível atualizar o <head>:',
        error
      )
    }

    // --------------------------------------------
    // FADE / RENDER
    // --------------------------------------------

    await applyFade(root, async () => {
      // ----------------------------------------
      // INSERT HTML
      // ----------------------------------------

      root.innerHTML = html

      // ----------------------------------------
      // REEXECUTE SCRIPTS
      // ----------------------------------------

      try {
        await reexecuteScripts(root)
      } catch (error) {
        console.warn(
          '[SPA] Erro ao reexecutar scripts:',
          error
        )
      }

      // ----------------------------------------
      // PAGE LOADED
      // ----------------------------------------

      /*
       *
       * IMPORTANTE:
       *
       * page é o objeto COMPLETO da rota.
       *
       * Exemplo:
       *
       * {
       *   type: 'link',
       *   href: '#/sobre',
       *   tooltip: 'Sobre',
       *   icon: 'about',
       *   navigation: 'page',
       *   position: 2,
       *   page: '/sobre',
       *   components: [...]
       * }
       *
       */

      document.dispatchEvent(
        new CustomEvent('spa:pageLoaded', {
          detail: {
            client,

            // Caminho lógico
            pagePath,

            // Objeto completo
            // da rota
            page,

            // Root atual
            root,

            // URL física
            url: pageUrl,
          },
        })
      )
    })

    // --------------------------------------------
    // SUCCESS
    // --------------------------------------------

    console.log('[SPA] Página carregada:', pagePath)

    return true
  } catch (error) {
    // --------------------------------------------
    // ERROR LOG
    // --------------------------------------------

    console.error('[SPA] Erro ao carregar página:', error)

    // --------------------------------------------
    // ERROR CONTENT
    // --------------------------------------------

    root.innerHTML = `
      <p>
        Erro ao carregar página.
      </p>
    `

    // --------------------------------------------
    // PAGE ERROR
    // --------------------------------------------

    document.dispatchEvent(
      new CustomEvent('spa:error', {
        detail: {
          client,

          pagePath,

          page,

          root,

          error,

          url: pageUrl,
        },
      })
    )

    return false
  }
}

// --------------------------------------------------
// PUBLIC PAGE RESOLVER
// --------------------------------------------------

export { resolvePageUrl }

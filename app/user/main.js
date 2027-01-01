// ==================================================
//
// NEXO USER
// MAIN
//
// ==================================================

import { getCurrentUser } from './api/auth.js'

import { getProfile } from './api/profile.js'

import { getOverview } from './api/overview.js'

import { getLinks } from './api/links.js'

import { getAppearance } from './api/appearance.js'

import { renderWelcome } from './views/welcome.js'

import { renderRegister } from './views/register.js'

import { renderLogin } from './views/login.js'

import { renderDashboard } from './views/dashboard/index.js'

import { renderIcons } from './views/dashboard/icons.js'

import {
  getState,
  resetState,
  setLoading,
  setError,
  clearError,
  setMessage,
  setScreen,
  setUser,
  setProfile,
  setOverview,
  setLinks,
  setAppearance,
} from './state/store.js'

import { setHtml } from './utils/dom.js'

// ==================================================
//
// ROOT
//
// ==================================================

const root = document.querySelector('#app')

if (!root) {
  throw new Error('Elemento #app não encontrado.')
}

// ==================================================
//
// INITIAL ROUTE
//
// ==================================================

function resolveInitialScreen() {
  const pathname = window.location.pathname

  if (pathname === '/user/register') {
    return 'register'
  }

  if (pathname === '/user/login') {
    return 'login'
  }

  return 'welcome'
}

// ==================================================
//
// NAVIGATION
//
// ==================================================

function navigatePath(path, { replace = false } = {}) {
  const method = replace ? 'replaceState' : 'pushState'

  window.history[method]({}, '', path)
}

// ==================================================
//
// LOAD USER
//
// ==================================================

async function loadCurrentUser() {
  try {
    const result = await getCurrentUser()

    const user =
      result?.user ||
      result?.data ||
      (result?.authenticated ? result : null)

    if (!user) {
      return null
    }

    setUser(user)

    return user
  } catch {
    return null
  }
}

// ==================================================
//
// LOAD DASHBOARD DATA
//
// ==================================================

async function loadDashboardData() {
  const [
    overviewResult,
    profileResult,
    linksResult,
    appearanceResult,
  ] = await Promise.all([
    getOverview(),
    getProfile(),
    getLinks(),
    getAppearance(),
  ])

  const overview =
    overviewResult?.overview ||
    overviewResult?.data ||
    overviewResult ||
    null

  const profile =
    profileResult?.profile ||
    profileResult?.data ||
    profileResult ||
    null

  const links = Array.isArray(linksResult?.links)
    ? linksResult.links
    : Array.isArray(linksResult?.data)
      ? linksResult.data
      : Array.isArray(linksResult)
        ? linksResult
        : []

  const appearance =
    appearanceResult?.appearance ||
    appearanceResult?.data ||
    appearanceResult ||
    null

  setOverview(overview)

  setProfile(profile)

  setLinks(links)

  setAppearance(appearance)

  return {
    overview,
    profile,
    links,
    appearance,
  }
}

// ==================================================
//
// RENDER WELCOME
//
// ==================================================

function showWelcome() {
  clearError()

  setMessage(null)

  setScreen('welcome')

  navigatePath('/user', {
    replace: true,
  })

  renderWelcome(root, {
    onRegister: () => {
      showRegister()
    },

    onLogin: () => {
      showLogin()
    },
  })
}

// ==================================================
//
// RENDER REGISTER
//
// ==================================================

function showRegister() {
  clearError()

  setMessage(null)

  setScreen('register')

  navigatePath('/user/register')

  renderRegister(root, {
    onBack: () => {
      showWelcome()
    },

    onSuccess: async (result) => {
      const user = result?.user || result?.data || null

      if (user) {
        setUser(user)
      }

      await showDashboard()
    },
  })
}

// ==================================================
//
// RENDER LOGIN
//
// ==================================================

function showLogin() {
  clearError()

  setMessage(null)

  setScreen('login')

  navigatePath('/user/login')

  renderLogin(root, {
    onBack: () => {
      showWelcome()
    },

    onSuccess: async (result) => {
      const user = result?.user || result?.data || null

      if (user) {
        setUser(user)
      }

      await showDashboard()
    },
  })
}

// ==================================================
//
// RENDER DASHBOARD
//
// ==================================================

async function showDashboard(section = 'home') {
  setLoading(true)

  clearError()

  setMessage(null)

  try {
    let state = getState()

    let user = state.user

    // ----------------------------------------------
    // AUTH
    // ----------------------------------------------

    if (!user) {
      user = await loadCurrentUser()
    }

    if (!user) {
      resetState()

      showLogin()

      return
    }

    // ----------------------------------------------
    // DATA
    // ----------------------------------------------

    state = getState()

    let overview = state.overview

    let profile = state.profile

    let links = state.links

    let appearance = state.appearance

    if (!overview || !profile || !appearance) {
      const data = await loadDashboardData()

      overview = data.overview

      profile = data.profile

      links = data.links

      appearance = data.appearance
    }

    // ----------------------------------------------
    // SCREEN
    // ----------------------------------------------

    setScreen('dashboard')

    navigatePath('/user')

    await renderDashboard(root, {
      user,
      overview,
      profile,
      links,
      appearance,
      section,

      // --------------------------------------------
      // LOGOUT
      // --------------------------------------------

      onLogout: async () => {
        await handleLogout()
      },

      // --------------------------------------------
      // SECTION
      // --------------------------------------------

      onSectionChange: (nextSection) => {
        return nextSection
      },

      // --------------------------------------------
      // OVERVIEW
      // --------------------------------------------

      onOverviewChanged: async (updatedOverview) => {
        setOverview(updatedOverview)

        const current = getState()

        const updatedUser = updatedOverview?.user || null

        const updatedProfile =
          updatedOverview?.profile || null

        setUser({
          ...(current.user || {}),
          ...(updatedUser || {}),

          ...(updatedProfile
            ? {
                name:
                  updatedProfile?.name ||
                  current.user?.name,

                username:
                  updatedProfile?.username ||
                  current.user?.username,
              }
            : {}),
        })

        if (updatedProfile) {
          setProfile(updatedProfile)
        }
      },

      // --------------------------------------------
      // PROFILE
      // --------------------------------------------

      onProfileChanged: async (updatedProfile) => {
        setProfile(updatedProfile)

        const current = getState()

        setUser({
          ...(current.user || {}),

          name: updatedProfile?.name || current.user?.name,

          username:
            updatedProfile?.username ||
            current.user?.username,
        })
      },

      // --------------------------------------------
      // LINKS
      // --------------------------------------------

      onLinksChanged: async (updatedLinks) => {
        setLinks(updatedLinks)
      },

      // --------------------------------------------
      // APPEARANCE
      // --------------------------------------------

      onAppearanceChanged: async (updatedAppearance) => {
        setAppearance(updatedAppearance)
      },
    })

    // ----------------------------------------------
    // ICONS
    // ----------------------------------------------

    if (section === 'icons') {
      await renderIcons()
    }
  } catch (error) {
    setError(error)

    setHtml(
      root,
      `
        <main class="user-error">
          <section class="user-error__content">

            <span class="user-error__eyebrow">
              Nexo
            </span>

            <h1 class="user-error__title">
              Não foi possível carregar o painel.
            </h1>

            <p class="user-error__description">
              ${
                error?.message ||
                'Ocorreu um erro inesperado.'
              }
            </p>

            <div class="user-error__actions">

              <button
                type="button"
                class="user-button user-button--primary"
                data-action="retry"
              >
                Tentar novamente
              </button>

              <button
                type="button"
                class="user-button user-button--secondary"
                data-action="login"
              >
                Voltar para o login
              </button>

            </div>

          </section>
        </main>
      `
    )

    root
      .querySelector('[data-action="retry"]')
      ?.addEventListener('click', () => {
        showDashboard(section)
      })

    root
      .querySelector('[data-action="login"]')
      ?.addEventListener('click', () => {
        showLogin()
      })
  } finally {
    setLoading(false)
  }
}

// ==================================================
//
// LOGOUT
//
// ==================================================

async function handleLogout() {
  try {
    const { logoutUser } = await import('./api/auth.js')

    await logoutUser()
  } catch {
    // A sessão local será limpa
    // mesmo que a requisição falhe.
  }

  resetState()

  showLogin()
}

// ==================================================
//
// INITIALIZATION
//
// ==================================================

async function initialize() {
  const initialScreen = resolveInitialScreen()

  // ----------------------------------------------
  // CHECK SESSION
  // ----------------------------------------------

  const user = await loadCurrentUser()

  // ----------------------------------------------
  // AUTHENTICATED
  // ----------------------------------------------

  if (user) {
    await showDashboard()

    return
  }

  // ----------------------------------------------
  // PUBLIC AUTH SCREENS
  // ----------------------------------------------

  if (initialScreen === 'register') {
    showRegister()

    return
  }

  if (initialScreen === 'login') {
    showLogin()

    return
  }

  showWelcome()
}

// ==================================================
//
// BROWSER NAVIGATION
//
// ==================================================

window.addEventListener('popstate', async () => {
  const user = await loadCurrentUser()

  if (user) {
    await showDashboard()

    return
  }

  const screen = resolveInitialScreen()

  if (screen === 'register') {
    showRegister()

    return
  }

  if (screen === 'login') {
    showLogin()

    return
  }

  showWelcome()
})

// ==================================================
//
// START
//
// ==================================================

initialize()

//
// --------------------------------------------------
// STATE
// --------------------------------------------------
//

import { apiUrl, API_CREDENTIALS } from '../user/api/base.js'

const state = {
  profiles: [],

  selectedProfile: null,
}

//
// --------------------------------------------------
// ELEMENTS
// --------------------------------------------------
//

const navigationItems = document.querySelectorAll(
  '.cms-navigation__item'
)

const viewTitle = document.querySelector('#cms-view-title')

const viewContent = document.querySelector(
  '#cms-view-content'
)

//
// --------------------------------------------------
// VIEWS
// --------------------------------------------------
//

const views = {
  dashboard: {
    title: 'Dashboard',

    render: renderDashboard,
  },

  profiles: {
    title: 'Perfis',

    render: renderProfiles,
  },

  config: {
    title: 'Configuração',

    render: renderPlaceholder,
  },

  pages: {
    title: 'Páginas',

    render: renderPlaceholder,
  },

  models: {
    title: 'Modelos',

    render: renderPlaceholder,
  },

  images: {
    title: 'Imagens',

    render: renderPlaceholder,
  },

  icons: {
    title: 'Ícones',

    render: renderPlaceholder,
  },

  media: {
    title: 'Mídias',

    render: renderPlaceholder,
  },
}

//
// --------------------------------------------------
// API
// --------------------------------------------------
//

async function fetchProfiles() {
  const response = await fetch(apiUrl('/api/cms/clients'), {
    credentials: API_CREDENTIALS,
  })

  let data

  try {
    data = await response.json()
  } catch {
    throw new Error('A resposta da API é inválida.')
  }

  if (!response.ok || !data?.success) {
    throw new Error(
      data?.error || 'Não foi possível carregar os perfis.'
    )
  }

  return Array.isArray(data.clients) ? data.clients : []
}

//
// --------------------------------------------------
// LOAD PROFILES
// --------------------------------------------------
//

async function loadProfiles() {
  try {
    state.profiles = await fetchProfiles()

    return state.profiles
  } catch (error) {
    console.error(
      '[NEXO CMS] Erro ao carregar perfis:',
      error
    )

    state.profiles = []

    throw error
  }
}

//
// --------------------------------------------------
// RENDER DASHBOARD
// --------------------------------------------------
//

async function renderDashboard() {
  viewContent.innerHTML = `

    <div class="cms-empty">

      <div>

        <strong>
          Nexo CMS
        </strong>

        <p>
          Carregando informações...
        </p>

      </div>

    </div>

  `

  try {
    await loadProfiles()

    const profileCount = state.profiles.length

    viewContent.innerHTML = `

      <div class="cms-dashboard">

        <div class="cms-dashboard__welcome">

          <div>

            <span
              class="cms-dashboard__eyebrow"
            >
              Nexo CMS
            </span>

            <h2>
              Visão geral
            </h2>

            <p>
              Gerencie os perfis e os conteúdos do Nexo.
            </p>

          </div>

        </div>

        <div class="cms-dashboard__grid">

          <button
            type="button"
            class="cms-card"
            data-dashboard-view="profiles"
          >

            <span
              class="cms-card__label"
            >
              Perfis
            </span>

            <strong
              class="cms-card__value"
            >
              ${profileCount}
            </strong>

            <span
              class="cms-card__description"
            >
              ${
                profileCount === 1
                  ? 'perfil cadastrado'
                  : 'perfis cadastrados'
              }
            </span>

          </button>

        </div>

      </div>

    `

    bindDashboardActions()
  } catch (error) {
    viewContent.innerHTML = `

      <div class="cms-empty">

        <div>

          <strong>
            Não foi possível carregar o Dashboard.
          </strong>

          <p>
            ${escapeHtml(error.message)}
          </p>

          <button
            type="button"
            class="cms-button"
            data-action="retry-dashboard"
          >
            Tentar novamente
          </button>

        </div>

      </div>

    `

    const retryButton = viewContent.querySelector(
      '[data-action="retry-dashboard"]'
    )

    retryButton?.addEventListener('click', () => {
      loadView('dashboard')
    })
  }
}

//
// --------------------------------------------------
// RENDER PROFILES
// --------------------------------------------------
//

async function renderProfiles() {
  viewContent.innerHTML = `

    <div class="cms-empty">

      <div>

        <strong>
          Perfis
        </strong>

        <p>
          Carregando perfis...
        </p>

      </div>

    </div>

  `

  try {
    await loadProfiles()

    if (!state.profiles.length) {
      viewContent.innerHTML = `

        <div class="cms-empty">

          <div>

            <strong>
              Nenhum perfil encontrado.
            </strong>

            <p>
              Crie o primeiro perfil para começar.
            </p>

          </div>

        </div>

      `

      return
    }

    viewContent.innerHTML = `

      <div class="cms-profiles">

        <div
          class="cms-profiles__header"
        >

          <div>

            <span
              class="cms-dashboard__eyebrow"
            >
              Perfis
            </span>

            <h2>
              Perfis cadastrados
            </h2>

          </div>

          <span
            class="cms-profiles__count"
          >
            ${state.profiles.length}
          </span>

        </div>

        <div
          class="cms-profiles__grid"
        >

          ${state.profiles
            .map((profile) => renderProfileCard(profile))
            .join('')}

        </div>

      </div>

    `

    bindProfileActions()
  } catch (error) {
    viewContent.innerHTML = `

      <div class="cms-empty">

        <div>

          <strong>
            Não foi possível carregar os perfis.
          </strong>

          <p>
            ${escapeHtml(error.message)}
          </p>

          <button
            type="button"
            class="cms-button"
            data-action="retry-profiles"
          >
            Tentar novamente
          </button>

        </div>

      </div>

    `

    const retryButton = viewContent.querySelector(
      '[data-action="retry-profiles"]'
    )

    retryButton?.addEventListener('click', () => {
      loadView('profiles')
    })
  }
}

//
// --------------------------------------------------
// RENDER PROFILE CARD
// --------------------------------------------------
//

function renderProfileCard(profile) {
  const username = String(profile?.username || '')

  const name = String(profile?.name || `@${username}`)

  const path = String(profile?.path || `/${name}`)

  return `

    <button
      type="button"
      class="cms-profile-card"
      data-profile="${escapeAttribute(username)}"
    >

      <span
        class="cms-profile-card__name"
      >
        ${escapeHtml(name)}
      </span>

      <span
        class="cms-profile-card__username"
      >
        @${escapeHtml(username)}
      </span>

      <span
        class="cms-profile-card__path"
      >
        ${escapeHtml(path)}
      </span>

    </button>

  `
}

//
// --------------------------------------------------
// RENDER PLACEHOLDER
// --------------------------------------------------
//

function renderPlaceholder(view) {
  viewContent.innerHTML = `

    <div class="cms-empty">

      <div>

        <strong>
          ${escapeHtml(view.title)}
        </strong>

        <p>
          Esta seção será carregada em breve.
        </p>

      </div>

    </div>

  `
}

//
// --------------------------------------------------
// DASHBOARD ACTIONS
// --------------------------------------------------
//

function bindDashboardActions() {
  const buttons = viewContent.querySelectorAll(
    '[data-dashboard-view]'
  )

  buttons.forEach((button) => {
    button.addEventListener('click', () => {
      loadView(button.dataset.dashboardView)
    })
  })
}

//
// --------------------------------------------------
// PROFILE ACTIONS
// --------------------------------------------------
//

function bindProfileActions() {
  const profileCards = viewContent.querySelectorAll(
    '[data-profile]'
  )

  profileCards.forEach((card) => {
    card.addEventListener('click', () => {
      const username = card.dataset.profile

      selectProfile(username)
    })
  })
}

//
// --------------------------------------------------
// SELECT PROFILE
// --------------------------------------------------
//

function selectProfile(username) {
  const profile = state.profiles.find(
    (item) => String(item?.username) === String(username)
  )

  if (!profile) {
    return
  }

  state.selectedProfile = profile

  console.log('[NEXO CMS] Perfil selecionado:', profile)

  /*
   * A próxima etapa utilizará este estado
   * para abrir o painel individual do perfil.
   */
}

//
// --------------------------------------------------
// SET ACTIVE NAVIGATION
// --------------------------------------------------
//

function setActiveNavigation(viewName) {
  navigationItems.forEach((item) => {
    const isActive = item.dataset.view === viewName

    item.classList.toggle('is-active', isActive)
  })
}

//
// --------------------------------------------------
// LOAD VIEW
// --------------------------------------------------
//

function loadView(viewName) {
  const view = views[viewName]

  if (!view) {
    return
  }

  viewTitle.textContent = view.title

  setActiveNavigation(viewName)

  view.render(view)
}

//
// --------------------------------------------------
// NAVIGATION
// --------------------------------------------------
//

function handleNavigation() {
  navigationItems.forEach((item) => {
    item.addEventListener('click', () => {
      const viewName = item.dataset.view

      loadView(viewName)
    })
  })
}

//
// --------------------------------------------------
// ESCAPE HTML
// --------------------------------------------------
//

function escapeHtml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

//
// --------------------------------------------------
// ESCAPE ATTRIBUTE
// --------------------------------------------------
//

function escapeAttribute(value) {
  return escapeHtml(value)
}

//
// --------------------------------------------------
// INITIALIZE
// --------------------------------------------------
//

function initializeCms() {
  handleNavigation()

  loadView('dashboard')
}

//
// --------------------------------------------------
// START
// --------------------------------------------------
//

initializeCms()

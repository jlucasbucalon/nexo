// ==================================================
// NEXO USER
// DASHBOARD
// INDEX
// ==================================================

import { setHtml } from '../../utils/dom.js'

import { escapeHtml } from '../../utils/html.js'

import { setDashboardSection } from '../../state/store.js'

import { renderDashboardHome } from './home.js'

import { renderDashboardLinks } from './links.js'

import { renderDashboardPages } from './pages.js'

import { renderDashboardSettings } from './settings.js'

import { renderBackground } from './background.js'

import { renderImages } from './images.js'

import { renderIcons } from './icons.js'

import { renderMedia } from './media.js'

// ==================================================
// NAVIGATION
// ==================================================

const NAVIGATION = [
  {
    group: 'content',
    label: 'Conteúdo',

    items: [
      {
        id: 'overview',
        label: 'Visão geral',
        icon: '⌂',
      },

      {
        id: 'links',
        label: 'Links',
        icon: '↗',
      },

      {
        id: 'pages',
        label: 'Páginas',
        icon: '▤',
      },
    ],
  },

  {
    group: 'resources',
    label: 'Recursos',

    items: [
      {
        id: 'assets-icons',
        label: 'Ícones',
        icon: '◇',
      },

      {
        id: 'assets-images',
        label: 'Imagens',
        icon: '▧',
      },

      {
        id: 'assets-media',
        label: 'Mídias',
        icon: '▶',
      },
    ],
  },

  {
    group: 'appearance',
    label: 'Aparência',

    items: [
      {
        id: 'appearance-profile',
        label: 'Perfil',
        icon: '◉',
      },

      {
        id: 'appearance-header',
        label: 'Header',
        icon: '▣',
      },

      {
        id: 'appearance-menu',
        label: 'Menu',
        icon: '☰',
      },

      {
        id: 'appearance-home',
        label: 'Home',
        icon: '⌂',
      },

      {
        id: 'appearance-background',
        label: 'Fundo',
        icon: '◒',
      },

      {
        id: 'appearance-footer',
        label: 'Footer',
        icon: '▤',
      },
    ],
  },

  {
    group: 'settings',
    label: 'Configurações',

    items: [
      {
        id: 'settings-general',
        label: 'Geral',
        icon: '⚙',
      },
    ],
  },
]

// ==================================================
// SECTION NORMALIZATION
// ==================================================

function normalizeSection(section) {
  const value = typeof section === 'string' ? section : ''

  const aliases = {
    home: 'overview',

    profile: 'overview',

    appearance: 'appearance-home',

    settings: 'settings-general',
  }

  const normalized = aliases[value] || value

  const allowedSections = [
    'overview',

    'links',

    'pages',

    'assets-icons',

    'assets-images',

    'assets-media',

    'appearance-profile',

    'appearance-header',

    'appearance-menu',

    'appearance-home',

    'appearance-background',

    'appearance-footer',

    'settings-general',
  ]

  return allowedSections.includes(normalized)
    ? normalized
    : 'overview'
}

// ==================================================
// NAVIGATION HELPERS
// ==================================================

function getNavigationItem(section) {
  for (const group of NAVIGATION) {
    const item = group.items.find(
      (entry) => entry.id === section
    )

    if (item) {
      return item
    }
  }

  return null
}

function getNavigationGroup(section) {
  for (const group of NAVIGATION) {
    if (group.items.some((item) => item.id === section)) {
      return group
    }
  }

  return null
}

// ==================================================
// USER HELPERS
// ==================================================

function getUsername() {
  const value =
    currentOverview?.profile?.username ||
    currentProfile?.username ||
    currentUser?.username ||
    ''

  return typeof value === 'string'
    ? value.replace(/^@+/, '')
    : ''
}

// ==================================================
// DASHBOARD STATE
// ==================================================

let currentUser = null

let currentOverview = null

let currentProfile = null

let currentLinks = []

let currentAppearance = null

let currentSection = 'overview'

let currentCallbacks = {
  onLogout: null,

  onSectionChange: null,

  onOverviewChanged: null,

  onProfileChanged: null,

  onLinksChanged: null,

  onAppearanceChanged: null,
}

let shellElements = {
  profileName: null,

  profileUsername: null,

  profileAvatar: null,

  publicLink: null,

  mobilePublic: null,
}

// ==================================================
// SHELL USER
// ==================================================

function refreshShellUser() {
  const name =
    currentOverview?.profile?.name ||
    currentProfile?.name ||
    currentUser?.name ||
    'Usuário'

  const username =
    currentOverview?.profile?.username ||
    currentProfile?.username ||
    currentUser?.username ||
    ''

  const cleanUsername =
    typeof username === 'string'
      ? username.replace(/^@+/, '')
      : ''

  const image = currentProfile?.image || ''

  // ----------------------------------------------
  // NAME
  // ----------------------------------------------

  if (shellElements.profileName) {
    shellElements.profileName.textContent = name
  }

  // ----------------------------------------------
  // USERNAME
  // ----------------------------------------------

  if (shellElements.profileUsername) {
    shellElements.profileUsername.textContent = username
      ? `@${cleanUsername}`
      : ''
  }

  // ----------------------------------------------
  // AVATAR
  // ----------------------------------------------

  if (shellElements.profileAvatar) {
    if (image) {
      shellElements.profileAvatar.innerHTML = `

        <img
          src="${escapeHtml(image)}"
          alt=""
        >

      `
    } else {
      const initial =
        typeof name === 'string' && name.trim()
          ? name.trim().charAt(0).toUpperCase()
          : '?'

      shellElements.profileAvatar.textContent = initial
    }
  }

  // ----------------------------------------------
  // PUBLIC LINK
  // ----------------------------------------------

  const hasPublicProfile = Boolean(cleanUsername)

  if (shellElements.publicLink) {
    if (hasPublicProfile) {
      shellElements.publicLink.href = `/@${encodeURIComponent(
        cleanUsername
      )}`

      shellElements.publicLink.hidden = false
    } else {
      shellElements.publicLink.href = '#'

      shellElements.publicLink.hidden = true
    }
  }

  // ----------------------------------------------
  // MOBILE PUBLIC
  // ----------------------------------------------

  if (shellElements.mobilePublic) {
    if (hasPublicProfile) {
      shellElements.mobilePublic.disabled = false

      shellElements.mobilePublic.hidden = false
    } else {
      shellElements.mobilePublic.disabled = true

      shellElements.mobilePublic.hidden = true
    }
  }
}

// ==================================================
// NAVIGATION
// ==================================================

function renderNavigation() {
  return `

    <nav
      class="user-dashboard__nav"
      data-role="dashboard-navigation"
      aria-label="Navegação do dashboard"
    >

      ${NAVIGATION.map(
        (group) => `

          <section
            class="user-dashboard__nav-group"
            data-navigation-group="${escapeHtml(
              group.group
            )}"
          >

            <div
              class="user-dashboard__nav-group-title"
            >
              ${escapeHtml(group.label)}
            </div>

            <div
              class="user-dashboard__nav-group-items"
            >

              ${group.items
                .map(
                  (item) => `

                    <button
                      type="button"
                      class="user-dashboard__nav-item"
                      data-section="${escapeHtml(item.id)}"
                    >

                      <span
                        class="user-dashboard__nav-icon"
                        aria-hidden="true"
                      >
                        ${escapeHtml(item.icon)}
                      </span>

                      <span>
                        ${escapeHtml(item.label)}
                      </span>

                    </button>

                  `
                )
                .join('')}

            </div>

          </section>

        `
      ).join('')}

    </nav>

  `
}

// ==================================================
// SHELL
// ==================================================

function renderShell() {
  return `

    <div class="user-dashboard">

      <aside
        class="user-dashboard__sidebar"
        data-role="dashboard-sidebar"
      >

        <div class="user-dashboard__brand">

          <span
            class="user-dashboard__brand-name"
          >
            NEXO
          </span>

        </div>

        <div class="user-dashboard__profile">

          <div
            class="user-dashboard__profile-avatar"
            data-role="profile-avatar"
          ></div>

          <div class="user-dashboard__profile-info">

            <div
              class="user-dashboard__profile-name"
              data-role="profile-name"
            ></div>

            <div
              class="user-dashboard__profile-username"
              data-role="profile-username"
            ></div>

          </div>

        </div>

        ${renderNavigation()}

        <div class="user-dashboard__sidebar-footer">

          <a
            class="user-dashboard__public-link"
            data-role="public-link"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            hidden
          >
            Ver meu Nexo
          </a>

          <button
            type="button"
            class="user-dashboard__logout"
            data-action="logout"
          >
            Sair
          </button>

        </div>

      </aside>

      <div
        class="user-dashboard__mobile-overlay"
        data-role="mobile-overlay"
        hidden
      ></div>

      <header
        class="user-dashboard__mobile-header"
        data-role="mobile-header"
      >

        <button
          type="button"
          class="user-dashboard__mobile-menu"
          data-action="toggle-sidebar"
          aria-label="Abrir menu"
        >
          ☰
        </button>

        <span
          class="user-dashboard__mobile-title"
        >
          NEXO
        </span>

        <button
          type="button"
          class="user-dashboard__mobile-public"
          data-action="open-public"
          hidden
        >
          Ver
        </button>

      </header>

      <main class="user-dashboard__main">

        <div
          class="user-dashboard__content"
          data-role="dashboard-content"
        ></div>

      </main>

    </div>

  `
}

// ==================================================
// NAVIGATION STATE
// ==================================================

function updateNavigation() {
  const buttons = document.querySelectorAll(
    '[data-role="dashboard-navigation"] [data-section]'
  )

  buttons.forEach((button) => {
    const section = button.dataset.section

    button.classList.toggle(
      'is-active',
      section === currentSection
    )
  })
}

// ==================================================
// MOBILE SIDEBAR
// ==================================================

function setSidebarOpen(open) {
  const sidebar = document.querySelector(
    '[data-role="dashboard-sidebar"]'
  )

  const overlay = document.querySelector(
    '[data-role="mobile-overlay"]'
  )

  if (!sidebar || !overlay) {
    return
  }

  sidebar.classList.toggle('is-open', Boolean(open))

  overlay.hidden = !open
}

// ==================================================
// APPEARANCE PLACEHOLDER
// ==================================================

function renderAppearancePlaceholder(section) {
  const item = getNavigationItem(section)

  const label = item?.label || 'Aparência'

  return `

    <section class="user-panel">

      <div class="user-panel__header">

        <h2 class="user-panel__title">
          ${escapeHtml(label)}
        </h2>

        <p class="user-panel__description">
          Personalize a aparência do seu Nexo.
        </p>

      </div>

      <div class="user-panel__body">

        <div class="user-panel__message">

          O editor específico de
          ${escapeHtml(label)}
          será conectado nesta etapa da construção
          do novo sistema de aparência.

        </div>

      </div>

    </section>

  `
}

// ==================================================
// ASSETS PLACEHOLDER
// ==================================================

function renderAssetsPlaceholder(section) {
  const item = getNavigationItem(section)

  const label = item?.label || 'Recursos'

  return `

    <section class="user-panel">

      <div class="user-panel__header">

        <h2 class="user-panel__title">
          ${escapeHtml(label)}
        </h2>

        <p class="user-panel__description">
          Gerencie os recursos utilizados
          no seu Nexo.
        </p>

      </div>

      <div class="user-panel__body">

        <div class="user-panel__message">

          O gerenciamento de
          ${escapeHtml(label.toLowerCase())}
          será conectado nesta etapa.

        </div>

      </div>

    </section>

  `
}

// ==================================================
// SECTION RENDER
// ==================================================

async function renderSection() {
  const content = document.querySelector(
    '[data-role="dashboard-content"]'
  )

  if (!content) {
    return
  }

  const group = getNavigationGroup(currentSection)

  const item = getNavigationItem(currentSection)

  try {
    // ------------------------------------------------
    // OVERVIEW
    // ------------------------------------------------

    if (currentSection === 'overview') {
      await renderDashboardHome(content, {
        user: currentUser,

        overview: currentOverview,

        profile: currentProfile,

        links: currentLinks,

        onOverviewChanged: async (updatedOverview) => {
          currentOverview = updatedOverview || null

          // --------------------------------------
          // PROFILE
          // --------------------------------------

          if (updatedOverview?.profile) {
            currentProfile = updatedOverview.profile
          }

          // --------------------------------------
          // USER
          // --------------------------------------

          if (updatedOverview?.user) {
            currentUser = {
              ...(currentUser || {}),

              ...updatedOverview.user,
            }
          } else if (updatedOverview?.profile) {
            currentUser = {
              ...(currentUser || {}),

              name:
                updatedOverview.profile.name ||
                currentUser?.name,

              username:
                updatedOverview.profile.username ||
                currentUser?.username,
            }
          }

          // --------------------------------------
          // SHELL
          // --------------------------------------

          refreshShellUser()

          // --------------------------------------
          // EXTERNAL CALLBACK
          // --------------------------------------

          if (
            typeof currentCallbacks.onOverviewChanged ===
            'function'
          ) {
            await currentCallbacks.onOverviewChanged(
              updatedOverview
            )
          }
        },
      })

      return
    }

    // ------------------------------------------------
    // LINKS
    // ------------------------------------------------

    if (currentSection === 'links') {
      await renderDashboardLinks(content, {
        user: currentUser,

        profile: currentProfile,

        links: currentLinks,

        appearance: currentAppearance,

        onLinksChanged: async (updatedLinks) => {
          currentLinks = Array.isArray(updatedLinks)
            ? updatedLinks
            : []

          if (
            typeof currentCallbacks.onLinksChanged ===
            'function'
          ) {
            await currentCallbacks.onLinksChanged(
              currentLinks
            )
          }
        },
      })

      return
    }

    // ------------------------------------------------
    // PAGES
    // ------------------------------------------------

    if (currentSection === 'pages') {
      await renderDashboardPages(content, {
        onPagesChanged: async () => {
          // As páginas são persistidas
          // diretamente pelo editor
          // de páginas.
        },
      })

      return
    }

    // ------------------------------------------------
    // ICONS
    // ------------------------------------------------

    if (currentSection === 'assets-icons') {
      setHtml(
        content,
        `

          <div
            data-dashboard-view="icons"
          ></div>

        `
      )

      await renderIcons()

      return
    }

    // ------------------------------------------------
    // IMAGES
    // ------------------------------------------------

    if (currentSection === 'assets-images') {
      renderImages(content)

      return
    }

    // ------------------------------------------------
    // MEDIA
    // ------------------------------------------------

    if (currentSection === 'assets-media') {
      setHtml(
        content,
        `

          <div
            data-dashboard-view="media"
          ></div>

        `
      )

      await renderMedia()

      return
    }

    // ------------------------------------------------
    // OTHER ASSETS
    // ------------------------------------------------

    if (currentSection.startsWith('assets-')) {
      setHtml(
        content,
        renderAssetsPlaceholder(currentSection)
      )

      return
    }

    // ------------------------------------------------
    // APPEARANCE BACKGROUND
    // ------------------------------------------------

    if (currentSection === 'appearance-background') {
      await renderBackground(content, {
        onSaved: async (updatedAppearance) => {
          currentAppearance = updatedAppearance

          if (
            typeof currentCallbacks.onAppearanceChanged ===
            'function'
          ) {
            await currentCallbacks.onAppearanceChanged(
              updatedAppearance
            )
          }
        },
      })

      return
    }

    // ------------------------------------------------
    // OTHER APPEARANCE
    // ------------------------------------------------

    if (currentSection.startsWith('appearance-')) {
      setHtml(
        content,
        renderAppearancePlaceholder(currentSection)
      )

      return
    }

    // ------------------------------------------------
    // SETTINGS
    // ------------------------------------------------

    if (currentSection === 'settings-general') {
      await renderDashboardSettings(content, {
        user: currentUser,

        profile: currentProfile,

        links: currentLinks,

        appearance: currentAppearance,
      })

      return
    }

    // ------------------------------------------------
    // UNKNOWN SECTION
    // ------------------------------------------------

    setHtml(
      content,
      `

        <section
          class="user-dashboard__empty"
        >

          <div
            class="user-dashboard__empty-title"
          >
            Seção não encontrada
          </div>

          <div
            class="user-dashboard__empty-description"
          >

            Não foi possível carregar
            ${escapeHtml(
              item?.label || group?.label || currentSection
            )}.

          </div>

        </section>

      `
    )
  } catch (error) {
    console.error(
      'Erro ao renderizar seção do dashboard:',
      error
    )

    setHtml(
      content,
      `

        <section class="user-panel">

          <div
            class="user-panel__header"
          >

            <h2 class="user-panel__title">
              Não foi possível carregar
            </h2>

          </div>

          <div
            class="user-panel__body"
          >

            <div
              class="user-panel__message
                     user-panel__message--error"
            >

              Ocorreu um erro ao carregar
              esta seção.

            </div>

          </div>

        </section>

      `
    )
  }
}

// ==================================================
// EVENT LISTENERS
// ==================================================

function bindEvents() {
  const navigation = document.querySelector(
    '[data-role="dashboard-navigation"]'
  )

  navigation?.addEventListener('click', async (event) => {
    const button = event.target.closest('[data-section]')

    if (!button) {
      return
    }

    const nextSection = normalizeSection(
      button.dataset.section
    )

    if (nextSection === currentSection) {
      setSidebarOpen(false)

      return
    }

    currentSection = nextSection

    setDashboardSection(currentSection)

    updateNavigation()

    setSidebarOpen(false)

    if (
      typeof currentCallbacks.onSectionChange === 'function'
    ) {
      await currentCallbacks.onSectionChange(currentSection)
    }

    await renderSection()
  })

  // ----------------------------------------------
  // LOGOUT
  // ----------------------------------------------

  const logoutButton = document.querySelector(
    '[data-action="logout"]'
  )

  logoutButton?.addEventListener('click', async () => {
    if (typeof currentCallbacks.onLogout === 'function') {
      await currentCallbacks.onLogout()
    }
  })

  // ----------------------------------------------
  // TOGGLE SIDEBAR
  // ----------------------------------------------

  const toggleButton = document.querySelector(
    '[data-action="toggle-sidebar"]'
  )

  toggleButton?.addEventListener('click', () => {
    const sidebar = document.querySelector(
      '[data-role="dashboard-sidebar"]'
    )

    const isOpen = sidebar?.classList.contains('is-open')

    setSidebarOpen(!isOpen)
  })

  // ----------------------------------------------
  // OVERLAY
  // ----------------------------------------------

  const overlay = document.querySelector(
    '[data-role="mobile-overlay"]'
  )

  overlay?.addEventListener('click', () => {
    setSidebarOpen(false)
  })

  // ----------------------------------------------
  // MOBILE PUBLIC
  // ----------------------------------------------

  const mobilePublic = document.querySelector(
    '[data-action="open-public"]'
  )

  mobilePublic?.addEventListener('click', () => {
    const username = getUsername()

    if (!username) {
      return
    }

    window.open(
      `/@${encodeURIComponent(username)}`,
      '_blank',
      'noopener,noreferrer'
    )
  })
}

// ==================================================
// MAIN RENDER
// ==================================================

export async function renderDashboard(
  root,
  {
    user,
    overview,
    profile,
    links,
    appearance,
    section = 'overview',
    onLogout,
    onSectionChange,
    onOverviewChanged,
    onProfileChanged,
    onLinksChanged,
    onAppearanceChanged,
  } = {}
) {
  currentUser = user || null

  currentOverview = overview || null

  currentProfile = profile || null

  currentLinks = Array.isArray(links) ? links : []

  currentAppearance = appearance || null

  currentSection = normalizeSection(section)

  // ----------------------------------------------
  // CALLBACKS
  // ----------------------------------------------

  currentCallbacks = {
    onLogout,

    onSectionChange,

    onOverviewChanged,

    onProfileChanged,

    onLinksChanged,

    onAppearanceChanged,
  }

  // ----------------------------------------------
  // SHELL
  // ----------------------------------------------

  setHtml(root, renderShell())

  // ----------------------------------------------
  // CACHE SHELL ELEMENTS
  // ----------------------------------------------

  shellElements = {
    profileName: root.querySelector(
      '[data-role="profile-name"]'
    ),

    profileUsername: root.querySelector(
      '[data-role="profile-username"]'
    ),

    profileAvatar: root.querySelector(
      '[data-role="profile-avatar"]'
    ),

    publicLink: root.querySelector(
      '[data-role="public-link"]'
    ),

    mobilePublic: root.querySelector(
      '[data-action="open-public"]'
    ),
  }

  // ----------------------------------------------
  // INITIAL SHELL STATE
  // ----------------------------------------------

  refreshShellUser()

  updateNavigation()

  // ----------------------------------------------
  // EVENTS
  // ----------------------------------------------

  bindEvents()

  // ----------------------------------------------
  // INITIAL SECTION
  // ----------------------------------------------

  setDashboardSection(currentSection)

  await renderSection()

  // ----------------------------------------------
  // RETURN
  // ----------------------------------------------

  return root
}

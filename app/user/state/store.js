// ==================================================
// NEXO USER
// STATE STORE
// ==================================================

const initialState = {
  // ------------------------------------------------
  // AUTH
  // ------------------------------------------------

  user: null,

  authenticated: false,

  // ------------------------------------------------
  // APPLICATION
  // ------------------------------------------------

  screen: 'welcome',

  dashboardSection: 'home',

  // ------------------------------------------------
  // DATA
  // ------------------------------------------------

  overview: null,

  profile: null,

  links: [],

  appearance: null,

  // ------------------------------------------------
  // UI
  // ------------------------------------------------

  loading: false,

  error: null,

  message: null,
}

// ==================================================
// STATE
// ==================================================

let state = structuredClone(initialState)

// ==================================================
// GET STATE
// ==================================================

export function getState() {
  return state
}

// ==================================================
// SET STATE
// ==================================================

export function setState(updates) {
  if (
    !updates ||
    typeof updates !== 'object' ||
    Array.isArray(updates)
  ) {
    throw new Error(
      'As atualizações do estado devem ser um objeto.'
    )
  }

  state = {
    ...state,
    ...updates,
  }

  return state
}

// ==================================================
// RESET STATE
// ==================================================

export function resetState() {
  state = structuredClone(initialState)

  return state
}

// ==================================================
// LOADING
// ==================================================

export function setLoading(value) {
  state = {
    ...state,
    loading: Boolean(value),
  }

  return state
}

// ==================================================
// ERROR
// ==================================================

export function setError(error) {
  let message = null

  if (typeof error === 'string') {
    message = error
  } else if (error && typeof error.message === 'string') {
    message = error.message
  }

  state = {
    ...state,
    error: message,
  }

  return state
}

// ==================================================
// CLEAR ERROR
// ==================================================

export function clearError() {
  state = {
    ...state,
    error: null,
  }

  return state
}

// ==================================================
// MESSAGE
// ==================================================

export function setMessage(message) {
  state = {
    ...state,
    message: typeof message === 'string' ? message : null,
  }

  return state
}

// ==================================================
// CLEAR MESSAGE
// ==================================================

export function clearMessage() {
  state = {
    ...state,
    message: null,
  }

  return state
}

// ==================================================
// SCREEN
// ==================================================

export function setScreen(screen) {
  if (typeof screen !== 'string' || !screen.trim()) {
    throw new Error('A tela deve ser informada.')
  }

  state = {
    ...state,
    screen: screen.trim(),
  }

  return state
}

// ==================================================
// DASHBOARD SECTION
// ==================================================

export function setDashboardSection(section) {
  if (typeof section !== 'string' || !section.trim()) {
    throw new Error(
      'A seção do dashboard deve ser informada.'
    )
  }

  state = {
    ...state,
    dashboardSection: section.trim(),
  }

  return state
}

// ==================================================
// AUTHENTICATED USER
// ==================================================

export function setUser(user) {
  state = {
    ...state,

    user: user || null,

    authenticated: Boolean(user),
  }

  return state
}

// ==================================================
// OVERVIEW
// ==================================================

export function setOverview(overview) {
  state = {
    ...state,

    overview: overview || null,
  }

  return state
}

// ==================================================
// PROFILE
// ==================================================

export function setProfile(profile) {
  state = {
    ...state,

    profile: profile || null,
  }

  return state
}

// ==================================================
// LINKS
// ==================================================

export function setLinks(links) {
  state = {
    ...state,

    links: Array.isArray(links) ? links : [],
  }

  return state
}

// ==================================================
// APPEARANCE
// ==================================================

export function setAppearance(appearance) {
  state = {
    ...state,

    appearance: appearance || null,
  }

  return state
}

// ==================================================
// EXPORT DEFAULT
// ==================================================

export default {
  getState,

  setState,

  resetState,

  setLoading,

  setError,

  clearError,

  setMessage,

  clearMessage,

  setScreen,

  setDashboardSection,

  setUser,

  setOverview,

  setProfile,

  setLinks,

  setAppearance,
}

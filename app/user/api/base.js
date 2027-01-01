// ==================================================
// NEXO
// BASE DA API (front Vercel -> back Render)
// ==================================================
//
// Arquitetura: o front roda na Vercel e o back
// (servidor Express) roda na Render. Quando a página
// é servida pelo próprio back (Render) ou localmente,
// as chamadas /api continuam relativas. Em qualquer
// outra origem (Vercel, domínio próprio), vão para o
// endereço do back na Render.
//
// Para trocar o back sem mexer no código, defina
// window.NEXO_API_BASE antes dos scripts da página.

const BACKEND_URL = 'https://nexo-uehg.onrender.com'

function resolveApiBase() {
  if (typeof window === 'undefined') return ''

  const override = window.NEXO_API_BASE
  if (typeof override === 'string') {
    return override.replace(/\/$/, '')
  }

  const { hostname } = window.location

  const servedByBackend =
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname.endsWith('.onrender.com')

  return servedByBackend ? '' : BACKEND_URL
}

export const API_BASE = resolveApiBase()

// A sessão é um cookie HttpOnly do back; 'include'
// manda/recebe o cookie também cross-site (Vercel ->
// Render) e continua funcionando same-origin.
export const API_CREDENTIALS = 'include'

export function apiUrl(url) {
  if (typeof url !== 'string') return url
  if (!url.startsWith('/api/')) return url
  return `${API_BASE}${url}`
}

// ==================================================
// NEXO USER
// WELCOME VIEW
// ==================================================

import { escapeHtml } from '../utils/html.js'

import { setHtml } from '../utils/dom.js'

// ==================================================
// RENDER WELCOME
// ==================================================

export function renderWelcome(
  root,
  { onRegister, onLogin } = {}
) {
  if (!root) {
    throw new Error(
      'O elemento raiz da aplicação é obrigatório.'
    )
  }

  setHtml(
    root,
    `
      <main class="user-welcome">

        <section class="user-welcome__content">

          <div class="user-welcome__brand">
            <span class="user-welcome__brand-mark">
              N
            </span>

            <span class="user-welcome__brand-name">
              Nexo
            </span>
          </div>

          <div class="user-welcome__hero">

            <span class="user-welcome__eyebrow">
              Seu espaço na web
            </span>

            <h1 class="user-welcome__title">
              Crie seu Nexo.
            </h1>

            <p class="user-welcome__description">
              Crie seu perfil, organize seus links
              e tenha sua própria página no Nexo.
            </p>

          </div>

          <div class="user-welcome__actions">

            <button
              type="button"
              class="user-button user-button--primary"
              data-action="register"
            >
              Criar meu Nexo
            </button>

            <button
              type="button"
              class="user-button user-button--secondary"
              data-action="login"
            >
              Entrar
            </button>

          </div>

        </section>

      </main>
    `
  )

  const registerButton = root.querySelector(
    '[data-action="register"]'
  )

  const loginButton = root.querySelector(
    '[data-action="login"]'
  )

  // ------------------------------------------------
  // REGISTER
  // ------------------------------------------------

  registerButton?.addEventListener('click', () => {
    if (typeof onRegister === 'function') {
      onRegister()
    }
  })

  // ------------------------------------------------
  // LOGIN
  // ------------------------------------------------

  loginButton?.addEventListener('click', () => {
    if (typeof onLogin === 'function') {
      onLogin()
    }
  })

  return root
}

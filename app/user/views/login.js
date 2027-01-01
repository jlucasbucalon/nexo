// ==================================================
// NEXO USER
// LOGIN VIEW
// ==================================================

import { loginUser } from '../api/auth.js'

import { setHtml } from '../utils/dom.js'

// ==================================================
// RENDER LOGIN
// ==================================================

export function renderLogin(
  root,
  { onBack, onSuccess } = {}
) {
  if (!root) {
    throw new Error(
      'O elemento raiz da aplicação é obrigatório.'
    )
  }

  setHtml(
    root,
    `
      <main class="user-login">

        <section class="user-login__content">

          <div class="user-login__header">

            <button
              type="button"
              class="user-back"
              data-action="back"
            >
              ← Voltar
            </button>

            <div class="user-login__brand">
              Nexo
            </div>

          </div>

          <div class="user-login__intro">

            <span class="user-login__eyebrow">
              Bem-vindo de volta
            </span>

            <h1 class="user-login__title">
              Entrar no Nexo
            </h1>

            <p class="user-login__description">
              Acesse seu painel para administrar
              seu perfil e seus links.
            </p>

          </div>

          <form
            class="user-form"
            id="login-form"
          >

            <div
              class="user-form__message"
              data-role="message"
              hidden
            ></div>

            <div class="user-form__field">

              <label
                for="login-email"
              >
                E-mail
              </label>

              <input
                id="login-email"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="voce@email.com"
                required
              />

            </div>

            <div class="user-form__field">

              <label
                for="login-password"
              >
                Senha
              </label>

              <input
                id="login-password"
                name="password"
                type="password"
                autocomplete="current-password"
                placeholder="Sua senha"
                required
              />

            </div>

            <button
              type="submit"
              class="user-button user-button--primary user-button--full"
              data-action="submit"
            >
              Entrar
            </button>

          </form>

          <div class="user-login__footer">

            <span>
              Ainda não possui uma conta?
            </span>

            <button
              type="button"
              class="user-link-button"
              data-action="register"
            >
              Criar meu Nexo
            </button>

          </div>

        </section>

      </main>
    `
  )

  // ==================================================
  // ELEMENTS
  // ==================================================

  const form = root.querySelector('#login-form')

  const message = root.querySelector(
    '[data-role="message"]'
  )

  const submitButton = root.querySelector(
    '[data-action="submit"]'
  )

  const backButton = root.querySelector(
    '[data-action="back"]'
  )

  const registerButton = root.querySelector(
    '[data-action="register"]'
  )

  // ==================================================
  // MESSAGE
  // ==================================================

  function showMessage(text, type = 'error') {
    if (!message) {
      return
    }

    message.textContent = text || ''

    message.dataset.type = type

    message.hidden = !text
  }

  // ==================================================
  // LOADING
  // ==================================================

  function setSubmitting(value) {
    if (!submitButton) {
      return
    }

    submitButton.disabled = value

    submitButton.textContent = value
      ? 'Entrando...'
      : 'Entrar'
  }

  // ==================================================
  // SUBMIT
  // ==================================================

  form?.addEventListener('submit', async (event) => {
    event.preventDefault()

    showMessage('')

    const formData = new FormData(form)

    const email = String(formData.get('email') || '').trim()

    const password = String(formData.get('password') || '')

    // ----------------------------------------------
    // CLIENT VALIDATION
    // ----------------------------------------------

    if (!email) {
      showMessage('Informe seu e-mail.')
      return
    }

    if (!password) {
      showMessage('Informe sua senha.')
      return
    }

    setSubmitting(true)

    try {
      const result = await loginUser({
        email,
        password,
      })

      showMessage('Login realizado com sucesso.', 'success')

      if (typeof onSuccess === 'function') {
        await onSuccess(result)
      }
    } catch (error) {
      showMessage(
        error?.message ||
          'Não foi possível realizar o login.'
      )
    } finally {
      setSubmitting(false)
    }
  })

  // ==================================================
  // BACK
  // ==================================================

  backButton?.addEventListener('click', () => {
    if (typeof onBack === 'function') {
      onBack()
    }
  })

  // ==================================================
  // REGISTER
  // ==================================================

  registerButton?.addEventListener('click', () => {
    if (typeof onBack === 'function') {
      onBack()
    }
  })

  return root
}

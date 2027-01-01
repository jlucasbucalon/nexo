// ==================================================
// NEXO USER
// REGISTER VIEW
// ==================================================

import { registerUser } from '../api/auth.js'

import { escapeHtml } from '../utils/html.js'

import { setHtml } from '../utils/dom.js'

// ==================================================
// RENDER REGISTER
// ==================================================

export function renderRegister(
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
      <main class="user-register">

        <section class="user-register__content">

          <div class="user-register__header">

            <button
              type="button"
              class="user-back"
              data-action="back"
            >
              ← Voltar
            </button>

            <div class="user-register__brand">
              Nexo
            </div>

          </div>

          <div class="user-register__intro">

            <span class="user-register__eyebrow">
              Comece agora
            </span>

            <h1 class="user-register__title">
              Crie seu Nexo
            </h1>

            <p class="user-register__description">
              Crie seu perfil e comece a construir
              sua página.
            </p>

          </div>

          <form
            class="user-form"
            id="register-form"
          >

            <div
              class="user-form__message"
              data-role="message"
              hidden
            ></div>

            <div class="user-form__field">

              <label
                for="register-username"
              >
                Nome de usuário
              </label>

              <input
                id="register-username"
                name="username"
                type="text"
                autocomplete="username"
                placeholder="seunome"
                minlength="3"
                maxlength="30"
                required
              />

              <small>
                Use letras, números, "_" ou "-".
              </small>

            </div>

            <div class="user-form__field">

              <label
                for="register-name"
              >
                Nome
              </label>

              <input
                id="register-name"
                name="name"
                type="text"
                autocomplete="name"
                placeholder="Seu nome"
                maxlength="60"
                required
              />

            </div>

            <div class="user-form__field">

              <label
                for="register-description"
              >
                Descrição
              </label>

              <textarea
                id="register-description"
                name="description"
                rows="3"
                maxlength="160"
                placeholder="Uma breve descrição sobre você."
              ></textarea>

            </div>

            <div class="user-form__field">

              <label
                for="register-email"
              >
                E-mail
              </label>

              <input
                id="register-email"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="voce@email.com"
                required
              />

            </div>

            <div class="user-form__field">

              <label
                for="register-password"
              >
                Senha
              </label>

              <input
                id="register-password"
                name="password"
                type="password"
                autocomplete="new-password"
                placeholder="Crie uma senha"
                required
              />

            </div>

            <button
              type="submit"
              class="user-button user-button--primary user-button--full"
              data-action="submit"
            >
              Criar meu Nexo
            </button>

          </form>

          <div class="user-register__footer">

            <span>
              Já possui uma conta?
            </span>

            <button
              type="button"
              class="user-link-button"
              data-action="login"
            >
              Entrar
            </button>

          </div>

        </section>

      </main>
    `
  )

  // ==================================================
  // ELEMENTS
  // ==================================================

  const form = root.querySelector('#register-form')

  const message = root.querySelector(
    '[data-role="message"]'
  )

  const submitButton = root.querySelector(
    '[data-action="submit"]'
  )

  const backButton = root.querySelector(
    '[data-action="back"]'
  )

  const loginButton = root.querySelector(
    '[data-action="login"]'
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
      ? 'Criando...'
      : 'Criar meu Nexo'
  }

  // ==================================================
  // SUBMIT
  // ==================================================

  form?.addEventListener('submit', async (event) => {
    event.preventDefault()

    showMessage('')

    const formData = new FormData(form)

    const username = String(
      formData.get('username') || ''
    ).trim()

    const name = String(formData.get('name') || '').trim()

    const description = String(
      formData.get('description') || ''
    ).trim()

    const email = String(formData.get('email') || '').trim()

    const password = String(formData.get('password') || '')

    // ----------------------------------------------
    // CLIENT VALIDATION
    // ----------------------------------------------

    if (!username) {
      showMessage('Informe um nome de usuário.')
      return
    }

    if (!name) {
      showMessage('Informe seu nome.')
      return
    }

    if (!email) {
      showMessage('Informe seu e-mail.')
      return
    }

    if (!password) {
      showMessage('Informe uma senha.')
      return
    }

    setSubmitting(true)

    try {
      const result = await registerUser({
        username,
        name,
        description,
        email,
        password,
      })

      showMessage(
        'Seu Nexo foi criado com sucesso.',
        'success'
      )

      if (typeof onSuccess === 'function') {
        await onSuccess(result)
      }
    } catch (error) {
      showMessage(
        error?.message || 'Não foi possível criar seu Nexo.'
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
  // LOGIN
  // ==================================================

  loginButton?.addEventListener('click', () => {
    if (typeof onBack === 'function') {
      onBack()
    }
  })

  return root
}

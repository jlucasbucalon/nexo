// ==================================================
// NEXO USER
// DASHBOARD PROFILE VIEW
// ==================================================

import {
  getProfile,
  updateProfile,
} from '../../api/profile.js'

import { setHtml } from '../../utils/dom.js'

import { escapeHtml } from '../../utils/html.js'

// ==================================================
// RENDER PROFILE
// ==================================================

export async function renderDashboardProfile(
  root,
  { profile = null, onSaved } = {}
) {
  if (!root) {
    throw new Error(
      'O elemento raiz da aplicação é obrigatório.'
    )
  }

  let currentProfile = profile

  // ------------------------------------------------
  // LOAD PROFILE
  // ------------------------------------------------

  if (!currentProfile) {
    try {
      const result = await getProfile()

      currentProfile =
        result?.profile || result?.data || result || null
    } catch (error) {
      setHtml(
        root,
        `
          <section class="user-panel">

            <div class="user-panel__message user-panel__message--error">
              ${escapeHtml(
                error?.message ||
                  'Não foi possível carregar o perfil.'
              )}
            </div>

          </section>
        `
      )

      return root
    }
  }

  const current = currentProfile || {}

  // ==================================================
  // RENDER
  // ==================================================

  setHtml(
    root,
    `
      <section class="user-profile">

        <header class="user-profile__header">

          <div>

            <span class="user-profile__eyebrow">
              Perfil
            </span>

            <h1 class="user-profile__title">
              Seu perfil
            </h1>

            <p class="user-profile__description">
              Gerencie as informações que aparecem
              no seu Nexo.
            </p>

          </div>

        </header>

        <form
          class="user-form user-profile__form"
          data-role="profile-form"
        >

          <div
            class="user-form__message"
            data-role="message"
            hidden
          ></div>

          <div class="user-form__field">

            <label
              for="profile-name"
            >
              Nome
            </label>

            <input
              id="profile-name"
              name="name"
              type="text"
              autocomplete="name"
              maxlength="60"
              value="${escapeHtml(current.name || '')}"
              required
            />

          </div>

          <div class="user-form__field">

            <label
              for="profile-username"
            >
              Nome de usuário
            </label>

            <div class="user-form__input-prefix">
              <span>@</span>

              <input
                id="profile-username"
                name="username"
                type="text"
                autocomplete="username"
                minlength="3"
                maxlength="30"
                value="${escapeHtml(
                  String(current.username || '').replace(
                    /^@/,
                    ''
                  )
                )}"
                required
              />

            </div>

            <small>
              Seu endereço público será
              /@seuusuario.
            </small>

          </div>

          <div class="user-form__field">

            <label
              for="profile-description"
            >
              Descrição
            </label>

            <textarea
              id="profile-description"
              name="description"
              rows="4"
              maxlength="160"
              placeholder="Uma breve descrição sobre você."
            >${escapeHtml(
              current.description || ''
            )}</textarea>

          </div>

          <div class="user-profile__preview">

            <span class="user-profile__preview-label">
              Endereço público
            </span>

            <a
              href="/@${encodeURIComponent(
                String(current.username || '').replace(
                  /^@/,
                  ''
                )
              )}"
              target="_blank"
              rel="noopener noreferrer"
              data-role="public-link"
            >
              /@${escapeHtml(
                String(current.username || '').replace(
                  /^@/,
                  ''
                )
              )}
            </a>

          </div>

          <div class="user-form__actions">

            <button
              type="submit"
              class="user-button user-button--primary"
              data-action="save"
            >
              Salvar alterações
            </button>

          </div>

        </form>

      </section>
    `
  )

  // ==================================================
  // ELEMENTS
  // ==================================================

  const form = root.querySelector(
    '[data-role="profile-form"]'
  )

  const message = root.querySelector(
    '[data-role="message"]'
  )

  const saveButton = root.querySelector(
    '[data-action="save"]'
  )

  const usernameInput = root.querySelector(
    '#profile-username'
  )

  const publicLink = root.querySelector(
    '[data-role="public-link"]'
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

  function setSaving(value) {
    if (!saveButton) {
      return
    }

    saveButton.disabled = value

    saveButton.textContent = value
      ? 'Salvando...'
      : 'Salvar alterações'
  }

  // ==================================================
  // PUBLIC URL PREVIEW
  // ==================================================

  function updatePublicLink() {
    if (!usernameInput || !publicLink) {
      return
    }

    const username = usernameInput.value
      .trim()
      .replace(/^@/, '')

    publicLink.textContent = username
      ? `/@${username}`
      : '/@'

    publicLink.href = username
      ? `/@${encodeURIComponent(username)}`
      : '#'
  }

  usernameInput?.addEventListener('input', updatePublicLink)

  // ==================================================
  // SUBMIT
  // ==================================================

  form?.addEventListener('submit', async (event) => {
    event.preventDefault()

    showMessage('')

    const formData = new FormData(form)

    const name = String(formData.get('name') || '').trim()

    const username = String(formData.get('username') || '')
      .trim()
      .replace(/^@/, '')

    const description = String(
      formData.get('description') || ''
    ).trim()

    // ----------------------------------------------
    // VALIDATION
    // ----------------------------------------------

    if (!name) {
      showMessage('Informe seu nome.')
      return
    }

    if (!username) {
      showMessage('Informe um nome de usuário.')
      return
    }

    if (username.length < 3) {
      showMessage(
        'O nome de usuário deve ter pelo menos 3 caracteres.'
      )
      return
    }

    if (username.length > 30) {
      showMessage(
        'O nome de usuário deve ter no máximo 30 caracteres.'
      )
      return
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      showMessage(
        'O nome de usuário pode conter apenas letras, números, "_" e "-".'
      )
      return
    }

    if (description.length > 160) {
      showMessage(
        'A descrição deve ter no máximo 160 caracteres.'
      )
      return
    }

    setSaving(true)

    try {
      const result = await updateProfile({
        name,
        username,
        description,
      })

      const updatedProfile = result?.profile ||
        result?.data ||
        result || {
          name,
          username,
          description,
        }

      currentProfile = updatedProfile

      showMessage(
        'Perfil atualizado com sucesso.',
        'success'
      )

      updatePublicLink()

      if (typeof onSaved === 'function') {
        await onSaved(updatedProfile, result)
      }
    } catch (error) {
      showMessage(
        error?.message ||
          'Não foi possível atualizar o perfil.'
      )
    } finally {
      setSaving(false)
    }
  })

  return root
}

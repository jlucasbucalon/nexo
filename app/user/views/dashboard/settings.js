// ==================================================
// NEXO USER
// DASHBOARD SETTINGS VIEW
// ==================================================

import { logoutUser } from '../../api/auth.js'

import { setHtml } from '../../utils/dom.js'

import { escapeHtml } from '../../utils/html.js'

// ==================================================
// RENDER SETTINGS
// ==================================================

export function renderDashboardSettings(
  root,
  { user = null, onLogout } = {}
) {
  if (!root) {
    throw new Error(
      'O elemento raiz da aplicação é obrigatório.'
    )
  }

  const currentUser = user || {}

  const name =
    currentUser.name || currentUser.username || 'Usuário'

  const username = currentUser.username || ''

  const email = currentUser.email || ''

  setHtml(
    root,
    `
      <section class="user-settings">

        <header class="user-settings__header">

          <div>

            <span class="user-settings__eyebrow">
              Conta
            </span>

            <h1 class="user-settings__title">
              Configurações
            </h1>

            <p class="user-settings__description">
              Consulte as informações da sua conta
              e gerencie sua sessão.
            </p>

          </div>

        </header>

        <!-- ======================================== -->
        <!-- ACCOUNT -->
        <!-- ======================================== -->

        <section class="user-panel">

          <header class="user-panel__header">

            <div>

              <span class="user-panel__eyebrow">
                Minha conta
              </span>

              <h2 class="user-panel__title">
                Informações da conta
              </h2>

              <p class="user-panel__description">
                Dados utilizados para identificar
                sua conta no Nexo.
              </p>

            </div>

          </header>

          <div class="user-settings__account">

            <div class="user-settings__account-row">

              <span class="user-settings__account-label">
                Nome
              </span>

              <strong class="user-settings__account-value">
                ${escapeHtml(name)}
              </strong>

            </div>

            <div class="user-settings__account-row">

              <span class="user-settings__account-label">
                Nome de usuário
              </span>

              <strong class="user-settings__account-value">
                ${
                  username
                    ? `@${escapeHtml(username)}`
                    : '—'
                }
              </strong>

            </div>

            <div class="user-settings__account-row">

              <span class="user-settings__account-label">
                E-mail
              </span>

              <strong class="user-settings__account-value">
                ${email ? escapeHtml(email) : '—'}
              </strong>

            </div>

          </div>

        </section>

        <!-- ======================================== -->
        <!-- PUBLIC PAGE -->
        <!-- ======================================== -->

        <section class="user-panel">

          <header class="user-panel__header">

            <div>

              <span class="user-panel__eyebrow">
                Página pública
              </span>

              <h2 class="user-panel__title">
                Seu Nexo
              </h2>

              <p class="user-panel__description">
                Acesse sua página pública para
                visualizar o resultado.
              </p>

            </div>

          </header>

          ${
            username
              ? `
                <div class="user-settings__public">

                  <div class="user-settings__public-address">

                    <span>
                      Endereço público
                    </span>

                    <strong>
                      /@${escapeHtml(username)}
                    </strong>

                  </div>

                  <a
                    class="user-button user-button--secondary"
                    href="/@${encodeURIComponent(username)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Abrir meu Nexo
                  </a>

                </div>
              `
              : `
                <div class="user-panel__message">
                  Seu nome de usuário ainda não foi configurado.
                </div>
              `
          }

        </section>

        <!-- ======================================== -->
        <!-- SESSION -->
        <!-- ======================================== -->

        <section class="user-panel">

          <header class="user-panel__header">

            <div>

              <span class="user-panel__eyebrow">
                Sessão
              </span>

              <h2 class="user-panel__title">
                Sair da conta
              </h2>

              <p class="user-panel__description">
                Encerre a sessão atual neste dispositivo.
              </p>

            </div>

          </header>

          <div
            class="user-settings__session"
          >

            <div
              class="user-form__message"
              data-role="message"
              hidden
            ></div>

            <button
              type="button"
              class="user-button user-button--danger"
              data-action="logout"
            >
              Sair da conta
            </button>

          </div>

        </section>

      </section>
    `
  )

  // ==================================================
  // ELEMENTS
  // ==================================================

  const logoutButton = root.querySelector(
    '[data-action="logout"]'
  )

  const message = root.querySelector(
    '[data-role="message"]'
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
  // LOGOUT
  // ==================================================

  logoutButton?.addEventListener('click', async () => {
    const confirmed = window.confirm(
      'Deseja realmente sair da sua conta?'
    )

    if (!confirmed) {
      return
    }

    logoutButton.disabled = true

    logoutButton.textContent = 'Saindo...'

    showMessage('')

    try {
      await logoutUser()

      showMessage('Sessão encerrada.', 'success')

      if (typeof onLogout === 'function') {
        await onLogout()
      }
    } catch (error) {
      showMessage(
        error?.message ||
          'Não foi possível encerrar a sessão.'
      )

      logoutButton.disabled = false

      logoutButton.textContent = 'Sair da conta'
    }
  })

  return root
}

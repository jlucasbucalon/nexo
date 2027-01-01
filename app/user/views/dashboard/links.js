import {
  getLinks,
  createLink,
  updateLink,
  deleteLink,
} from '../../api/links.js'

import { setHtml } from '../../utils/dom.js'

import { escapeHtml } from '../../utils/html.js'

// ==================================================
// RENDER
// ==================================================

export async function renderDashboardLinks(
  root,
  { links = null, onChanged } = {}
) {
  if (!root) {
    throw new Error(
      'O elemento raiz da aplicação é obrigatório.'
    )
  }

  let currentLinks = Array.isArray(links)
    ? [...links]
    : null

  // ==================================================
  // LOAD
  // ==================================================

  if (!currentLinks) {
    try {
      const result = await getLinks()

      currentLinks = Array.isArray(result?.links)
        ? result.links
        : Array.isArray(result?.data)
          ? result.data
          : Array.isArray(result)
            ? result
            : []
    } catch (error) {
      setHtml(
        root,
        `
          <section class="user-panel">

            <div
              class="user-panel__message user-panel__message--error"
            >
              ${escapeHtml(
                error?.message ||
                  'Não foi possível carregar os links.'
              )}
            </div>

          </section>
        `
      )

      return root
    }
  }

  // ==================================================
  // HELPERS
  // ==================================================

  function getForm() {
    return root.querySelector('[data-role="link-form"]')
  }

  function getList() {
    return root.querySelector('[data-role="list"]')
  }

  function getMessage() {
    return root.querySelector('[data-role="message"]')
  }

  function showMessage(text, type = 'error') {
    const message = getMessage()

    if (!message) {
      return
    }

    message.textContent = text || ''

    message.dataset.type = type

    message.hidden = !text
  }

  // ==================================================
  // LIST
  // ==================================================

  function renderList() {
    const list = getList()

    if (!list) {
      return
    }

    const safeLinks = Array.isArray(currentLinks)
      ? currentLinks
      : []

    if (safeLinks.length === 0) {
      setHtml(
        list,
        `
          <div class="user-empty">

            <div class="user-empty__icon">
              +
            </div>

            <h2 class="user-empty__title">
              Nenhum link ainda
            </h2>

            <p class="user-empty__description">
              Adicione seu primeiro link
              para começar a montar seu Nexo.
            </p>

            <button
              type="button"
              class="user-button user-button--primary"
              data-action="new"
            >
              Adicionar primeiro link
            </button>

          </div>
        `
      )

      bindListEvents()

      return
    }

    setHtml(
      list,
      safeLinks
        .map((link) => {
          const id = String(link?.id || '')

          const title = String(link?.title || 'Sem título')

          const url = String(link?.url || '')

          const icon = String(link?.icon || '')

          const enabled = link?.enabled !== false

          return `
              <article
                class="user-link-card ${
                  enabled ? '' : 'is-disabled'
                }"
                data-link-id="${escapeHtml(id)}"
              >

                <div class="user-link-card__main">

                  <div class="user-link-card__icon">
                    ${icon ? escapeHtml(icon) : '↗'}
                  </div>

                  <div class="user-link-card__content">

                    <h2 class="user-link-card__title">
                      ${escapeHtml(title)}
                    </h2>

                    <a
                      class="user-link-card__url"
                      href="${escapeHtml(url)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ${escapeHtml(url)}
                    </a>

                  </div>

                </div>

                <div class="user-link-card__actions">

                  <span
                    class="user-link-card__status"
                    data-status
                  >
                    ${enabled ? 'Ativo' : 'Desativado'}
                  </span>

                  <button
                    type="button"
                    class="user-button user-button--small"
                    data-action="toggle"
                    data-id="${escapeHtml(id)}"
                  >
                    ${enabled ? 'Desativar' : 'Ativar'}
                  </button>

                  <button
                    type="button"
                    class="user-button user-button--small"
                    data-action="edit"
                    data-id="${escapeHtml(id)}"
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    class="user-button user-button--small user-button--danger"
                    data-action="delete"
                    data-id="${escapeHtml(id)}"
                  >
                    Excluir
                  </button>

                </div>

              </article>
            `
        })
        .join('')
    )

    bindListEvents()
  }

  // ==================================================
  // FORM
  // ==================================================

  function openNewForm() {
    const form = getForm()

    if (!form) {
      return
    }

    form.hidden = false

    form.dataset.mode = 'create'

    const idInput = form.querySelector('[name="id"]')

    const titleInput = form.querySelector('[name="title"]')

    const urlInput = form.querySelector('[name="url"]')

    const iconInput = form.querySelector('[name="icon"]')

    const enabledInput = form.querySelector(
      '[name="enabled"]'
    )

    if (idInput) {
      idInput.value = ''
    }

    if (titleInput) {
      titleInput.value = ''
    }

    if (urlInput) {
      urlInput.value = ''
    }

    if (iconInput) {
      iconInput.value = ''
    }

    if (enabledInput) {
      enabledInput.checked = true
    }

    const eyebrow = form.querySelector(
      '[data-role="form-eyebrow"]'
    )

    const formTitle = form.querySelector(
      '.user-links__form-title'
    )

    if (eyebrow) {
      eyebrow.textContent = 'Novo link'
    }

    if (formTitle) {
      formTitle.textContent = 'Adicionar link'
    }

    form.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  function openEditForm(id) {
    const form = getForm()

    if (!form) {
      return
    }

    const link = currentLinks.find(
      (item) => String(item?.id || '') === String(id)
    )

    if (!link) {
      showMessage('Link não encontrado.')

      return
    }

    form.hidden = false

    form.dataset.mode = 'edit'

    const idInput = form.querySelector('[name="id"]')

    const titleInput = form.querySelector('[name="title"]')

    const urlInput = form.querySelector('[name="url"]')

    const iconInput = form.querySelector('[name="icon"]')

    const enabledInput = form.querySelector(
      '[name="enabled"]'
    )

    if (idInput) {
      idInput.value = String(link.id || '')
    }

    if (titleInput) {
      titleInput.value = link.title || ''
    }

    if (urlInput) {
      urlInput.value = link.url || ''
    }

    if (iconInput) {
      iconInput.value = link.icon || ''
    }

    if (enabledInput) {
      enabledInput.checked = link.enabled !== false
    }

    const eyebrow = form.querySelector(
      '[data-role="form-eyebrow"]'
    )

    const formTitle = form.querySelector(
      '.user-links__form-title'
    )

    if (eyebrow) {
      eyebrow.textContent = 'Editar link'
    }

    if (formTitle) {
      formTitle.textContent = 'Editar link'
    }

    form.scrollIntoView({
      behavior: 'smooth',
      block: 'start',
    })
  }

  function closeForm() {
    const form = getForm()

    if (!form) {
      return
    }

    form.hidden = true
  }

  // ==================================================
  // CREATE / UPDATE
  // ==================================================

  async function handleSubmit(event) {
    event.preventDefault()

    const form = getForm()

    if (!form) {
      return
    }

    showMessage('')

    const formData = new FormData(form)

    const id = String(formData.get('id') || '').trim()

    const title = String(formData.get('title') || '').trim()

    const url = String(formData.get('url') || '').trim()

    const icon = String(formData.get('icon') || '').trim()

    const enabled = formData.get('enabled') === 'on'

    if (!title) {
      showMessage('Informe o título do link.')

      return
    }

    if (!url) {
      showMessage('Informe a URL do link.')

      return
    }

    const saveButton = form.querySelector(
      '[data-action="save"]'
    )

    if (saveButton) {
      saveButton.disabled = true

      saveButton.textContent = 'Salvando...'
    }

    const editing =
      form.dataset.mode === 'edit' && Boolean(id)

    try {
      let result

      if (editing) {
        result = await updateLink(id, {
          title,
          url,
          icon,
          enabled,
        })
      } else {
        result = await createLink({
          title,
          url,
          icon,
          enabled,
        })
      }

      const returnedLinks = Array.isArray(result?.links)
        ? result.links
        : null

      if (returnedLinks) {
        currentLinks = returnedLinks
      } else {
        const returnedLink =
          result?.link ||
          (result?.data && !Array.isArray(result.data)
            ? result.data
            : null)

        if (editing && returnedLink) {
          currentLinks = currentLinks.map((link) =>
            String(link?.id || '') === String(id)
              ? returnedLink
              : link
          )
        } else if (returnedLink) {
          currentLinks = [...currentLinks, returnedLink]
        } else {
          const refreshed = await getLinks()

          currentLinks = Array.isArray(refreshed?.links)
            ? refreshed.links
            : Array.isArray(refreshed?.data)
              ? refreshed.data
              : Array.isArray(refreshed)
                ? refreshed
                : currentLinks
        }
      }

      closeForm()

      renderList()

      showMessage(
        editing
          ? 'Link atualizado com sucesso.'
          : 'Link criado com sucesso.',
        'success'
      )

      if (typeof onChanged === 'function') {
        await onChanged(currentLinks, result)
      }
    } catch (error) {
      showMessage(
        error?.message || 'Não foi possível salvar o link.'
      )
    } finally {
      if (saveButton) {
        saveButton.disabled = false

        saveButton.textContent = 'Salvar link'
      }
    }
  }

  // ==================================================
  // TOGGLE
  // ==================================================

  async function handleToggle(id) {
    const link = currentLinks.find(
      (item) => String(item?.id || '') === String(id)
    )

    if (!link) {
      showMessage('Link não encontrado.')

      return
    }

    try {
      const result = await updateLink(id, {
        title: link.title || '',

        url: link.url || '',

        icon: link.icon || '',

        enabled: link.enabled === false,
      })

      const returnedLink =
        result?.link ||
        (result?.data && !Array.isArray(result.data)
          ? result.data
          : null)

      if (returnedLink) {
        currentLinks = currentLinks.map((item) =>
          String(item?.id || '') === String(id)
            ? returnedLink
            : item
        )
      } else {
        currentLinks = currentLinks.map((item) =>
          String(item?.id || '') === String(id)
            ? {
                ...item,
                enabled: item.enabled === false,
              }
            : item
        )
      }

      renderList()

      const updated = currentLinks.find(
        (item) => String(item?.id || '') === String(id)
      )

      showMessage(
        updated?.enabled === false
          ? 'Link desativado.'
          : 'Link ativado.',
        'success'
      )

      if (typeof onChanged === 'function') {
        await onChanged(currentLinks, result)
      }
    } catch (error) {
      showMessage(
        error?.message ||
          'Não foi possível alterar o estado do link.'
      )
    }
  }

  // ==================================================
  // DELETE
  // ==================================================

  async function handleDelete(id) {
    const link = currentLinks.find(
      (item) => String(item?.id || '') === String(id)
    )

    if (!link) {
      showMessage('Link não encontrado.')

      return
    }

    const confirmed = window.confirm(
      `Excluir o link "${link.title || 'Sem título'}"?`
    )

    if (!confirmed) {
      return
    }

    try {
      const result = await deleteLink(id)

      currentLinks = currentLinks.filter(
        (item) => String(item?.id || '') !== String(id)
      )

      renderList()

      showMessage('Link excluído com sucesso.', 'success')

      if (typeof onChanged === 'function') {
        await onChanged(currentLinks, result)
      }
    } catch (error) {
      showMessage(
        error?.message || 'Não foi possível excluir o link.'
      )
    }
  }

  // ==================================================
  // EVENTS
  // ==================================================

  function bindListEvents() {
    root
      .querySelectorAll('[data-action="edit"]')
      .forEach((button) => {
        button.addEventListener('click', () => {
          openEditForm(button.dataset.id)
        })
      })

    root
      .querySelectorAll('[data-action="toggle"]')
      .forEach((button) => {
        button.addEventListener('click', () => {
          handleToggle(button.dataset.id)
        })
      })

    root
      .querySelectorAll('[data-action="delete"]')
      .forEach((button) => {
        button.addEventListener('click', () => {
          handleDelete(button.dataset.id)
        })
      })

    root
      .querySelectorAll('[data-action="new"]')
      .forEach((button) => {
        button.addEventListener('click', openNewForm)
      })
  }

  function bindFormEvents() {
    const form = getForm()

    if (!form) {
      return
    }

    form.addEventListener('submit', handleSubmit)

    const cancelButton = form.querySelector(
      '[data-action="cancel"]'
    )

    cancelButton?.addEventListener('click', closeForm)
  }

  // ==================================================
  // PAGE RENDER
  // ==================================================

  function render() {
    setHtml(
      root,
      `
        <section class="user-links">

          <header class="user-links__header">

            <div>

              <span class="user-links__eyebrow">
                Linktree
              </span>

              <h1 class="user-links__title">
                Seus links
              </h1>

              <p class="user-links__description">
                Adicione e organize os links
                que aparecerão no seu Nexo.
              </p>

            </div>

            <button
              type="button"
              class="user-button user-button--primary"
              data-action="new"
            >
              + Adicionar link
            </button>

          </header>

          <div
            class="user-links__message"
            data-role="message"
            hidden
          ></div>

          <form
            class="user-form user-links__form"
            data-role="link-form"
            data-mode="create"
            hidden
          >

            <div class="user-links__form-header">

              <div>

                <span
                  class="user-links__form-eyebrow"
                  data-role="form-eyebrow"
                >
                  Novo link
                </span>

                <h2 class="user-links__form-title">
                  Adicionar link
                </h2>

              </div>

              <button
                type="button"
                class="user-button user-button--secondary"
                data-action="cancel"
              >
                Cancelar
              </button>

            </div>

            <input
              type="hidden"
              name="id"
              value=""
            />

            <div class="user-form__field">

              <label
                for="link-title"
              >
                Título
              </label>

              <input
                id="link-title"
                name="title"
                type="text"
                maxlength="80"
                placeholder="Instagram"
                required
              />

            </div>

            <div class="user-form__field">

              <label
                for="link-url"
              >
                URL
              </label>

              <input
                id="link-url"
                name="url"
                type="url"
                placeholder="https://..."
                required
              />

            </div>

            <div class="user-form__field">

              <label
                for="link-icon"
              >
                Ícone
              </label>

              <input
                id="link-icon"
                name="icon"
                type="text"
                maxlength="60"
                placeholder="instagram"
              />

            </div>

            <label class="user-links__enabled">

              <input
                type="checkbox"
                name="enabled"
                checked
              />

              <span>
                Link ativo
              </span>

            </label>

            <div class="user-form__actions">

              <button
                type="submit"
                class="user-button user-button--primary"
                data-action="save"
              >
                Salvar link
              </button>

            </div>

          </form>

          <div
            class="user-links__list"
            data-role="list"
          ></div>

        </section>
      `
    )

    renderList()

    bindFormEvents()
  }

  // ==================================================
  // INITIAL RENDER
  // ==================================================

  render()

  return root
}

// ==================================================
// DEFAULT EXPORT
// ==================================================

export default {
  renderDashboardLinks,
}

import { apiUrl, API_CREDENTIALS } from '../../api/base.js'

import { setHtml } from '../../utils/dom.js'
import { escapeHtml } from '../../utils/html.js'

const DEFAULT_PAGE = {
  id: '',
  title: '',
  type: 'page',
  style: 'default',
  settings: {},
  content: {},
}

function normalizePages(pages) {
  if (!Array.isArray(pages)) {
    return []
  }

  return pages.filter(
    (page) =>
      page &&
      typeof page === 'object' &&
      !Array.isArray(page)
  )
}

function normalizePage(page = {}) {
  return {
    ...DEFAULT_PAGE,
    ...page,

    id: typeof page.id === 'string' ? page.id : '',

    title: typeof page.title === 'string' ? page.title : '',

    type:
      typeof page.type === 'string' ? page.type : 'page',

    style:
      typeof page.style === 'string'
        ? page.style
        : 'default',

    settings:
      page.settings &&
      typeof page.settings === 'object' &&
      !Array.isArray(page.settings)
        ? page.settings
        : {},

    content:
      page.content &&
      typeof page.content === 'object' &&
      !Array.isArray(page.content)
        ? page.content
        : {},
  }
}

function createPageId(title) {
  const normalized =
    typeof title === 'string'
      ? title
          .trim()
          .toLowerCase()
          .normalize('NFD')
          .replace(/[\u0300-\u036f]/g, '')
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/^-+|-+$/g, '')
      : ''

  return normalized || `pagina-${Date.now()}`
}

function renderPageList(pages) {
  if (!pages.length) {
    return `
      <div class="user-panel__empty">
        <div class="user-panel__empty-title">
          Nenhuma página criada
        </div>

        <div class="user-panel__empty-description">
          Crie sua primeira página para começar
          a estruturar o conteúdo do seu Nexo.
        </div>
      </div>
    `
  }

  return `
    <div class="dashboard-pages__list">

      ${pages
        .map((page) => {
          const normalized = normalizePage(page)

          return `
          <article
            class="dashboard-pages__item"
            data-page-id="${escapeHtml(normalized.id)}"
          >

            <div class="dashboard-pages__item-content">

              <div class="dashboard-pages__item-title">
                ${escapeHtml(
                  normalized.title || 'Página sem título'
                )}
              </div>

              <div class="dashboard-pages__item-meta">
                <span>
                  ${escapeHtml(normalized.id)}
                </span>

                <span>
                  ${escapeHtml(normalized.type)}
                </span>

                <span>
                  Estilo:
                  ${escapeHtml(normalized.style)}
                </span>
              </div>

            </div>

            <div class="dashboard-pages__item-actions">

              <button
                type="button"
                class="user-button user-button--secondary"
                data-action="edit-page"
                data-page-id="${escapeHtml(normalized.id)}"
              >
                Editar
              </button>

              <button
                type="button"
                class="user-button user-button--danger"
                data-action="delete-page"
                data-page-id="${escapeHtml(normalized.id)}"
              >
                Excluir
              </button>

            </div>

          </article>
        `
        })
        .join('')}

    </div>
  `
}

function renderPageForm(page = DEFAULT_PAGE) {
  const normalized = normalizePage(page)

  const isEditing = Boolean(normalized.id)

  return `
    <section
      class="dashboard-pages__editor"
      data-role="page-editor"
    >

      <div class="user-panel__header">

        <div>
          <h2 class="user-panel__title">
            ${isEditing ? 'Editar página' : 'Nova página'}
          </h2>

          <p class="user-panel__description">
            Defina os dados básicos da página.
          </p>
        </div>

      </div>

      <form
        class="dashboard-pages__form"
        data-role="page-form"
      >

        <div class="user-form__field">

          <label
            class="user-form__label"
            for="page-title"
          >
            Título
          </label>

          <input
            id="page-title"
            name="title"
            type="text"
            class="user-form__input"
            value="${escapeHtml(normalized.title)}"
            placeholder="Ex.: Sobre mim"
            autocomplete="off"
            required
          >

        </div>

        <div class="user-form__field">

          <label
            class="user-form__label"
            for="page-id"
          >
            Identificador
          </label>

          <input
            id="page-id"
            name="id"
            type="text"
            class="user-form__input"
            value="${escapeHtml(normalized.id)}"
            placeholder="Ex.: sobre-mim"
            autocomplete="off"
            ${isEditing ? 'readonly' : ''}
            required
          >

          <div class="user-form__hint">
            Use letras, números, hífen e underscore.
          </div>

        </div>

        <div class="user-form__field">

          <label
            class="user-form__label"
            for="page-type"
          >
            Tipo
          </label>

          <input
            id="page-type"
            name="type"
            type="text"
            class="user-form__input"
            value="${escapeHtml(normalized.type)}"
            placeholder="page"
          >

        </div>

        <div class="user-form__field">

          <label
            class="user-form__label"
            for="page-style"
          >
            Estilo
          </label>

          <input
            id="page-style"
            name="style"
            type="text"
            class="user-form__input"
            value="${escapeHtml(normalized.style)}"
            placeholder="default"
          >

        </div>

        <div
          class="dashboard-pages__form-actions"
        >

          <button
            type="button"
            class="user-button user-button--secondary"
            data-action="cancel-page"
          >
            Cancelar
          </button>

          <button
            type="submit"
            class="user-button user-button--primary"
          >
            ${
              isEditing
                ? 'Salvar alterações'
                : 'Criar página'
            }
          </button>

        </div>

        <div
          class="dashboard-pages__form-message"
          data-role="page-form-message"
          hidden
        ></div>

      </form>

    </section>
  `
}

function renderPagesView(pages) {
  return `
    <section class="user-panel">

      <div class="user-panel__header">

        <div>
          <h2 class="user-panel__title">
            Páginas
          </h2>

          <p class="user-panel__description">
            Gerencie as páginas do seu Nexo.
          </p>
        </div>

        <button
          type="button"
          class="user-button user-button--primary"
          data-action="new-page"
        >
          Nova página
        </button>

      </div>

      <div class="user-panel__body">

        <div
          data-role="pages-list"
        >
          ${renderPageList(pages)}
        </div>

        <div
          data-role="page-editor-container"
        ></div>

      </div>

    </section>
  `
}

async function request(url, options = {}) {
  const response = await fetch(apiUrl(url), {
    credentials: API_CREDENTIALS,
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
  })

  let data = null

  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    const message =
      data?.error ||
      data?.message ||
      'Não foi possível concluir a solicitação.'

    throw new Error(message)
  }

  return data
}

async function getPages() {
  return request('/api/user/pages', {
    method: 'GET',
  })
}

async function savePages(pages) {
  return request('/api/user/pages', {
    method: 'PUT',
    body: JSON.stringify({
      pages,
    }),
  })
}

function extractPages(data) {
  if (Array.isArray(data)) {
    return data
  }

  if (Array.isArray(data?.pages)) {
    return data.pages
  }

  if (Array.isArray(data?.data)) {
    return data.data
  }

  return []
}

function showMessage(message, type = '') {
  const element = document.querySelector(
    '[data-role="page-form-message"]'
  )

  if (!element) {
    return
  }

  element.textContent = message
  element.hidden = false

  element.classList.toggle('is-error', type === 'error')

  element.classList.toggle('is-success', type === 'success')
}

function clearMessage() {
  const element = document.querySelector(
    '[data-role="page-form-message"]'
  )

  if (!element) {
    return
  }

  element.textContent = ''
  element.hidden = true
  element.classList.remove('is-error', 'is-success')
}

function renderEditor(page) {
  const container = document.querySelector(
    '[data-role="page-editor-container"]'
  )

  if (!container) {
    return
  }

  setHtml(container, renderPageForm(page))

  container.scrollIntoView({
    behavior: 'smooth',
    block: 'start',
  })
}

function closeEditor() {
  const container = document.querySelector(
    '[data-role="page-editor-container"]'
  )

  if (!container) {
    return
  }

  setHtml(container, '')
}

async function reloadList(pages) {
  const list = document.querySelector(
    '[data-role="pages-list"]'
  )

  if (!list) {
    return
  }

  setHtml(list, renderPageList(pages))
}

export async function renderDashboardPages(
  root,
  { pages = [], onPagesChanged } = {}
) {
  let currentPages = normalizePages(pages)

  try {
    if (!currentPages.length) {
      const response = await getPages()

      currentPages = extractPages(response)
    }
  } catch (error) {
    console.error('Erro ao carregar páginas:', error)
  }

  setHtml(root, renderPagesView(currentPages))

  const newPageButton = root.querySelector(
    '[data-action="new-page"]'
  )

  newPageButton?.addEventListener('click', () => {
    clearMessage()

    renderEditor({
      ...DEFAULT_PAGE,
    })
  })

  root.addEventListener('click', async (event) => {
    const editButton = event.target.closest(
      '[data-action="edit-page"]'
    )

    if (editButton) {
      const pageId = editButton.dataset.pageId

      const page = currentPages.find(
        (entry) => normalizePage(entry).id === pageId
      )

      if (!page) {
        return
      }

      renderEditor(page)
      return
    }

    const deleteButton = event.target.closest(
      '[data-action="delete-page"]'
    )

    if (deleteButton) {
      const pageId = deleteButton.dataset.pageId

      const page = currentPages.find(
        (entry) => normalizePage(entry).id === pageId
      )

      if (!page) {
        return
      }

      const title = normalizePage(page).title || pageId

      const confirmed = window.confirm(
        `Excluir a página "${title}"?`
      )

      if (!confirmed) {
        return
      }

      const nextPages = currentPages.filter(
        (entry) => normalizePage(entry).id !== pageId
      )

      try {
        const response = await savePages(nextPages)

        currentPages = extractPages(response)

        if (!currentPages.length) {
          currentPages = nextPages
        }

        await reloadList(currentPages)

        closeEditor()

        if (typeof onPagesChanged === 'function') {
          await onPagesChanged(currentPages)
        }
      } catch (error) {
        console.error('Erro ao excluir página:', error)

        window.alert(
          error.message ||
            'Não foi possível excluir a página.'
        )
      }

      return
    }

    const cancelButton = event.target.closest(
      '[data-action="cancel-page"]'
    )

    if (cancelButton) {
      closeEditor()
    }
  })

  root.addEventListener('submit', async (event) => {
    const form = event.target.closest(
      '[data-role="page-form"]'
    )

    if (!form) {
      return
    }

    event.preventDefault()

    clearMessage()

    const formData = new FormData(form)

    const title = String(formData.get('title') || '').trim()

    const id = String(formData.get('id') || '').trim()

    const type = String(
      formData.get('type') || 'page'
    ).trim()

    const style = String(
      formData.get('style') || 'default'
    ).trim()

    if (!title) {
      showMessage(
        'O título da página é obrigatório.',
        'error'
      )
      return
    }

    if (!id) {
      showMessage(
        'O identificador da página é obrigatório.',
        'error'
      )
      return
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(id)) {
      showMessage(
        'O identificador pode conter apenas letras, números, "_" e "-".',
        'error'
      )
      return
    }

    const existingPage = currentPages.find(
      (entry) => normalizePage(entry).id === id
    )

    const editingId = form.querySelector('[name="id"]')
      ?.readOnly
      ? id
      : null

    if (existingPage && editingId !== id) {
      showMessage(
        'Já existe uma página com esse identificador.',
        'error'
      )
      return
    }

    const page = normalizePage({
      ...(existingPage || {}),
      id,
      title,
      type: type || 'page',
      style: style || 'default',
    })

    let nextPages

    if (existingPage) {
      nextPages = currentPages.map((entry) =>
        normalizePage(entry).id === id ? page : entry
      )
    } else {
      nextPages = [...currentPages, page]
    }

    try {
      const submitButton = form.querySelector(
        '[type="submit"]'
      )

      if (submitButton) {
        submitButton.disabled = true
      }

      const response = await savePages(nextPages)

      currentPages = extractPages(response)

      if (!currentPages.length) {
        currentPages = nextPages
      }

      await reloadList(currentPages)

      closeEditor()

      if (typeof onPagesChanged === 'function') {
        await onPagesChanged(currentPages)
      }
    } catch (error) {
      console.error('Erro ao salvar página:', error)

      showMessage(
        error.message ||
          'Não foi possível salvar a página.',
        'error'
      )

      const submitButton = form.querySelector(
        '[type="submit"]'
      )

      if (submitButton) {
        submitButton.disabled = false
      }
    }
  })

  return root
}

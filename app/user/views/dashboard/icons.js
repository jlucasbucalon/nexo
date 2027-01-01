// ==================================================
//
// NEXO USER
// DASHBOARD
// ICONS
//
// ==================================================

// ==================================================
//
// IMPORTS
//
// ==================================================

import { apiUrl, API_CREDENTIALS } from '../../api/base.js'

import { escapeHtml } from '../../utils/html.js'

// ==================================================
//
// STATE
//
// ==================================================

const state = {
  initialized: false,

  assets: [],

  loading: false,

  uploading: false,

  editing: null,

  modalOpen: false,

  uploadMethod: 'file',

  selectedFile: null,

  svgText: '',

  dragActive: false,
}

// ==================================================
//
// API
//
// ==================================================

async function request(url, options = {}) {
  const response = await fetch(apiUrl(url), {
    credentials: API_CREDENTIALS,
    ...options,
  })

  let data = null

  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    throw new Error(
      data?.error || 'Não foi possível realizar a operação.'
    )
  }

  return data
}

// ==================================================
//
// LOAD
//
// ==================================================

async function loadIcons() {
  state.loading = true

  try {
    const data = await request('/api/user/assets/icons')

    state.assets = Array.isArray(data?.assets)
      ? data.assets
      : []
  } finally {
    state.loading = false
  }
}

// ==================================================
//
// HELPERS
//
// ==================================================

function getAssetUrl(asset) {
  if (!asset || typeof asset.url !== 'string') {
    return ''
  }

  return asset.url
}

function getAssetName(asset) {
  if (!asset || typeof asset.name !== 'string') {
    return ''
  }

  return asset.name
}

function getAssetMime(asset) {
  if (!asset || typeof asset.mime !== 'string') {
    return ''
  }

  return asset.mime
}

function isGif(asset) {
  return getAssetMime(asset) === 'image/gif'
}

function isSvg(asset) {
  return getAssetMime(asset) === 'image/svg+xml'
}

function formatFileSize(size) {
  if (
    typeof size !== 'number' ||
    !Number.isFinite(size) ||
    size < 0
  ) {
    return ''
  }

  if (size < 1024) {
    return `${size} B`
  }

  if (size < 1024 * 1024) {
    return `${(size / 1024).toFixed(1)} KB`
  }

  if (size < 1024 * 1024 * 1024) {
    return `${(size / (1024 * 1024)).toFixed(1)} MB`
  }

  return `${(size / (1024 * 1024 * 1024)).toFixed(1)} GB`
}

function getTypeLabel(asset) {
  if (isGif(asset)) {
    return 'GIF'
  }

  if (isSvg(asset)) {
    return 'SVG'
  }

  return 'Ícone'
}

function getSelectedFileName() {
  if (!state.selectedFile) {
    return ''
  }

  return state.selectedFile.name || ''
}

function getSelectedFileSize() {
  if (!state.selectedFile) {
    return ''
  }

  return formatFileSize(state.selectedFile.size)
}

function getSelectedFileType() {
  if (!state.selectedFile) {
    return ''
  }

  if (state.selectedFile.type === 'image/svg+xml') {
    return 'SVG'
  }

  if (state.selectedFile.type === 'image/gif') {
    return 'GIF'
  }

  const name = state.selectedFile.name || ''

  if (name.toLowerCase().endsWith('.svg')) {
    return 'SVG'
  }

  if (name.toLowerCase().endsWith('.gif')) {
    return 'GIF'
  }

  return 'Arquivo'
}

function getFileExtension(name) {
  if (typeof name !== 'string') {
    return ''
  }

  const parts = name.split('.')

  if (parts.length < 2) {
    return ''
  }

  return parts.pop().toLowerCase()
}

function isAllowedFile(file) {
  if (!file) {
    return false
  }

  const extension = getFileExtension(file.name)

  const mime = file.type

  return (
    extension === 'svg' ||
    extension === 'gif' ||
    mime === 'image/svg+xml' ||
    mime === 'image/gif'
  )
}

function isSvgFile(file) {
  if (!file) {
    return false
  }

  return (
    getFileExtension(file.name) === 'svg' ||
    file.type === 'image/svg+xml'
  )
}

function isGifFile(file) {
  if (!file) {
    return false
  }

  return (
    getFileExtension(file.name) === 'gif' ||
    file.type === 'image/gif'
  )
}

function normalizeIconName(name) {
  if (typeof name !== 'string') {
    return ''
  }

  return name
    .trim()
    .replace(/\.[^/.]+$/, '')
    .replace(/[^a-zA-Z0-9_-]/g, '-')
    .replace(/-+/g, '-')
    .replace(/^[-_]+|[-_]+$/g, '')
    .slice(0, 80)
}

function createFileFromSvg(svgText) {
  const normalized =
    typeof svgText === 'string' ? svgText.trim() : ''

  if (!normalized) {
    throw new Error('Cole o código SVG antes de continuar.')
  }

  if (
    !/<svg[\s>]/i.test(normalized) ||
    !/<\/svg>/i.test(normalized)
  ) {
    throw new Error(
      'O conteúdo informado não parece ser um SVG válido.'
    )
  }

  return new File([normalized], 'icon.svg', {
    type: 'image/svg+xml',
  })
}

function resetUploadState() {
  state.uploadMethod = 'file'

  state.selectedFile = null

  state.svgText = ''

  state.dragActive = false
}

function getUploadFile() {
  if (state.uploadMethod === 'svg') {
    return createFileFromSvg(state.svgText)
  }

  return state.selectedFile
}

// ==================================================
//
// ICON
//
// ==================================================

function getIconSvg(name) {
  if (name === 'upload') {
    return `
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M12 16V4"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        />
        <path
          d="M7 9l5-5 5 5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M5 20h14"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        />
      </svg>
    `
  }

  if (name === 'edit') {
    return `
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M4 20h4L19 9a2.8 2.8 0 0 0-4-4L4 16v4z"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
        <path
          d="M13.5 6.5l4 4"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
        />
      </svg>
    `
  }

  if (name === 'trash') {
    return `
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M4 7h16"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
        />
        <path
          d="M9 7V4h6v3"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
        <path
          d="M7 7l1 13h8l1-13"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
      </svg>
    `
  }

  if (name === 'close') {
    return `
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M6 6l12 12M18 6L6 18"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
        />
      </svg>
    `
  }

  if (name === 'image') {
    return `
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <rect
          x="3"
          y="4"
          width="18"
          height="16"
          rx="2"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
        />
        <circle
          cx="8.5"
          cy="9"
          r="1.5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.5"
        />
        <path
          d="M4 17l5-5 3.5 3 2.5-2.5 5 5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
      </svg>
    `
  }

  if (name === 'file') {
    return `
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M6 3h8l4 4v14H6z"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
        <path
          d="M14 3v5h5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linejoin="round"
        />
      </svg>
    `
  }

  if (name === 'code') {
    return `
      <svg
        viewBox="0 0 24 24"
        aria-hidden="true"
      >
        <path
          d="M9 7L4 12l5 5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M15 7l5 5-5 5"
          fill="none"
          stroke="currentColor"
          stroke-width="1.8"
          stroke-linecap="round"
          stroke-linejoin="round"
        />
        <path
          d="M13.5 4.5l-3 15"
          fill="none"
          stroke="currentColor"
          stroke-width="1.7"
          stroke-linecap="round"
        />
      </svg>
    `
  }

  return ''
}

// ==================================================
//
// PREVIEW
//
// ==================================================

function renderAssetPreview(asset) {
  const url = getAssetUrl(asset)

  if (!url) {
    return `
      <div class="user-asset-card__preview">
        ${getIconSvg('image')}
      </div>
    `
  }

  return `
    <div class="user-asset-card__preview">
      <img
        src="${escapeHtml(url)}"
        alt="${escapeHtml(getAssetName(asset))}"
        loading="lazy"
      >
    </div>
  `
}

// ==================================================
//
// CARD
//
// ==================================================

function renderIconCard(asset) {
  const name = getAssetName(asset)

  const type = getTypeLabel(asset)

  const size = formatFileSize(asset.size)

  return `
    <article
      class="user-asset-card user-icon-card"
      data-icon-name="${escapeHtml(name)}"
    >

      ${renderAssetPreview(asset)}

      <div class="user-asset-card__body">

        <div class="user-asset-card__header">

          <div
            class="user-asset-card__name"
            title="${escapeHtml(name)}"
          >
            ${escapeHtml(name)}
          </div>

          <span class="user-asset-card__type">
            ${escapeHtml(type)}
          </span>

        </div>

        <div class="user-asset-card__meta">

          ${
            size
              ? `
                <span>
                  ${escapeHtml(size)}
                </span>
              `
              : ''
          }

          <span>
            Ícone
          </span>

        </div>

        <div class="user-asset-card__actions">

          <button
            type="button"
            class="user-asset-card__button"
            data-action="edit"
            data-name="${escapeHtml(name)}"
          >
            ${getIconSvg('edit')}

            <span>
              Substituir
            </span>
          </button>

          <button
            type="button"
            class="user-asset-card__button user-asset-card__button--danger"
            data-action="delete"
            data-name="${escapeHtml(name)}"
          >
            ${getIconSvg('trash')}

            <span>
              Excluir
            </span>
          </button>

        </div>

      </div>

    </article>
  `
}

// ==================================================
//
// EMPTY
//
// ==================================================

function renderEmpty() {
  return `
    <div class="user-assets-empty">

      <div class="user-assets-empty__icon">
        ${getIconSvg('image')}
      </div>

      <h3>
        Nenhum ícone cadastrado
      </h3>

      <p>
        Seus ícones SVG e GIF aparecerão aqui
        depois que você adicionar o primeiro arquivo.
      </p>

    </div>
  `
}

// ==================================================
//
// LIST
//
// ==================================================

function renderIconList() {
  if (state.loading) {
    return `
      <div class="user-assets-loading">
        Carregando ícones...
      </div>
    `
  }

  if (!state.assets.length) {
    return renderEmpty()
  }

  return `
    <div class="user-assets-grid">
      ${state.assets.map(renderIconCard).join('')}
    </div>
  `
}

// ==================================================
//
// SELECTED FILE
//
// ==================================================

function renderSelectedFile() {
  if (!state.selectedFile) {
    return ''
  }

  const name = getSelectedFileName()

  const size = getSelectedFileSize()

  const type = getSelectedFileType()

  let preview = ''

  if (state.selectedFile) {
    const url = URL.createObjectURL(state.selectedFile)

    preview = `
      <img
        src="${escapeHtml(url)}"
        alt=""
        class="user-icon-upload__preview-image"
      >
    `
  }

  return `
    <div
      class="user-icon-upload__selected"
    >

      <div
        class="user-icon-upload__selected-preview"
      >
        ${preview}
      </div>

      <div
        class="user-icon-upload__selected-info"
      >

        <strong
          title="${escapeHtml(name)}"
        >
          ${escapeHtml(name)}
        </strong>

        <span>
          ${escapeHtml(type)}
          ${size ? ` · ${escapeHtml(size)}` : ''}
        </span>

      </div>

      <button
        type="button"
        class="user-icon-upload__selected-remove"
        data-action="remove-file"
        aria-label="Remover arquivo"
      >
        ${getIconSvg('close')}
      </button>

    </div>
  `
}

// ==================================================
//
// UPLOAD AREA
//
// ==================================================

function renderFileUploadArea() {
  const hasFile = Boolean(state.selectedFile)

  if (hasFile) {
    return `
      <div class="user-icon-upload__file-state">
        ${renderSelectedFile()}

        <button
          type="button"
          class="user-icon-upload__change"
          data-action="choose-file"
        >
          Escolher outro arquivo
        </button>
      </div>
    `
  }

  return `
    <div
      class="
        user-icon-upload__dropzone
        ${state.dragActive ? 'is-dragging' : ''}
      "
      data-dropzone
    >

      <div
        class="user-icon-upload__dropzone-icon"
      >
        ${getIconSvg('upload')}
      </div>

      <strong>
        Arraste seu arquivo aqui
      </strong>

      <span>
        ou
      </span>

      <button
        type="button"
        class="user-icon-upload__browse"
        data-action="choose-file"
      >
        Escolher do computador
      </button>

      <small>
        SVG ou GIF · até 100 MB
      </small>

    </div>
  `
}

// ==================================================
//
// SVG PASTE
//
// ==================================================

function renderSvgPasteArea() {
  return `
    <div class="user-icon-upload__svg">

      <label
        class="user-icon-upload__svg-label"
        for="user-icon-svg"
      >
        Código SVG
      </label>

      <textarea
        id="user-icon-svg"
        class="user-icon-upload__svg-input"
        data-svg-input
        spellcheck="false"
        placeholder="<svg viewBox=&quot;0 0 24 24&quot;>...</svg>"
      >${escapeHtml(state.svgText)}</textarea>

      <div
        class="user-icon-upload__svg-footer"
      >
        <span>
          Cole o código completo do SVG.
        </span>

        ${
          state.svgText.trim()
            ? `
              <span
                class="user-icon-upload__svg-status"
              >
                SVG informado
              </span>
            `
            : ''
        }

      </div>

    </div>
  `
}

// ==================================================
//
// UPLOAD MODAL
//
// ==================================================

function renderUploadModal() {
  if (!state.modalOpen) {
    return ''
  }

  const editing = state.editing !== null

  const current = editing
    ? state.assets.find(
        (asset) => asset.name === state.editing
      )
    : null

  const title = editing
    ? 'Substituir ícone'
    : 'Adicionar ícone'

  const description = editing
    ? `Substitua o arquivo do ícone "${state.editing}".`
    : 'Escolha como deseja adicionar o seu ícone.'

  return `
    <div
      class="user-asset-modal"
      data-modal="icons"
    >

      <div
        class="user-asset-modal__backdrop"
        data-action="close-modal"
      ></div>

      <div
        class="user-asset-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-icons-modal-title"
      >

        <div
          class="user-asset-modal__header"
        >

          <div>

            <h2
              id="user-icons-modal-title"
            >
              ${escapeHtml(title)}
            </h2>

            <p>
              ${escapeHtml(description)}
            </p>

          </div>

          <button
            type="button"
            class="user-asset-modal__close"
            data-action="close-modal"
            aria-label="Fechar"
          >
            ${getIconSvg('close')}
          </button>

        </div>

        ${
          editing && current
            ? `
              <div
                class="user-asset-modal__current"
              >

                <div
                  class="user-asset-modal__current-preview"
                >
                  ${renderAssetPreview(current)}
                </div>

                <div>

                  <strong>
                    ${escapeHtml(current.name)}
                  </strong>

                  <span>
                    ${escapeHtml(getTypeLabel(current))}
                  </span>

                </div>

              </div>
            `
            : ''
        }

        <form
          class="user-asset-form"
          data-form="icon"
        >

          ${
            !editing
              ? `
                <div
                  class="user-asset-field"
                >

                  <label
                    for="user-icon-name"
                  >
                    Nome do ícone
                  </label>

                  <input
                    id="user-icon-name"
                    name="name"
                    type="text"
                    maxlength="80"
                    required
                    autocomplete="off"
                    placeholder="instagram"
                    value="${escapeHtml(
                      state.selectedFile
                        ? normalizeIconName(
                            state.selectedFile.name
                          )
                        : 'icon'
                    )}"
                  >

                  <small>
                    Use letras, números,
                    hífen e sublinhado.
                  </small>

                </div>
              `
              : ''
          }

          <div
            class="user-icon-upload"
          >

            ${
              !editing
                ? `
                  <div
                    class="user-icon-upload__methods"
                    role="tablist"
                    aria-label="Método de envio"
                  >

                    <button
                      type="button"
                      class="
                        user-icon-upload__method
                        ${
                          state.uploadMethod === 'file'
                            ? 'is-active'
                            : ''
                        }
                      "
                      data-action="method-file"
                      role="tab"
                      aria-selected="${
                        state.uploadMethod === 'file'
                      }"
                    >

                      ${getIconSvg('file')}

                      <span>
                        Arquivo
                      </span>

                    </button>

                    <button
                      type="button"
                      class="
                        user-icon-upload__method
                        ${
                          state.uploadMethod === 'svg'
                            ? 'is-active'
                            : ''
                        }
                      "
                      data-action="method-svg"
                      role="tab"
                      aria-selected="${
                        state.uploadMethod === 'svg'
                      }"
                    >

                      ${getIconSvg('code')}

                      <span>
                        Colar SVG
                      </span>

                    </button>

                  </div>
                `
                : ''
            }

            ${
              state.uploadMethod === 'file'
                ? renderFileUploadArea()
                : renderSvgPasteArea()
            }

            <input
              id="user-icon-file"
              name="file"
              type="file"
              accept=".svg,.gif,image/svg+xml,image/gif"
              hidden
            >

          </div>

          <div
            class="user-asset-form__error"
            data-form-error
            hidden
          ></div>

          <div
            class="user-asset-form__actions"
          >

            <button
              type="button"
              class="user-asset-form__cancel"
              data-action="close-modal"
            >
              Cancelar
            </button>

            <button
              type="submit"
              class="user-asset-form__submit"
            >
              ${editing ? 'Substituir' : 'Adicionar ícone'}
            </button>

          </div>

        </form>

      </div>

    </div>
  `
}

// ==================================================
//
// MAIN VIEW
//
// ==================================================

function render() {
  const container = document.querySelector(
    '[data-dashboard-view="icons"]'
  )

  if (!container) {
    return
  }

  container.innerHTML = `
    <section
      class="user-assets-page"
    >

      <header
        class="user-assets-header"
      >

        <div
          class="user-assets-header__content"
        >

          <span
            class="user-assets-header__eyebrow"
          >
            Assets
          </span>

          <h1>
            Ícones
          </h1>

          <p>
            Gerencie os ícones SVG e GIF
            utilizados no seu Nexo.
          </p>

        </div>

        <button
          type="button"
          class="user-assets-header__button"
          data-action="open-upload"
        >
          ${getIconSvg('upload')}

          <span>
            Adicionar ícone
          </span>
        </button>

      </header>

      <div
        class="user-assets-content"
        data-icons-list
      >
        ${renderIconList()}
      </div>

      ${renderUploadModal()}

    </section>
  `
}

// ==================================================
//
// OPEN CREATE MODAL
//
// ==================================================

function openCreateModal() {
  state.editing = null

  state.modalOpen = true

  resetUploadState()

  render()

  requestAnimationFrame(() => {
    const input = document.querySelector('#user-icon-name')

    input?.focus()
  })
}

// ==================================================
//
// OPEN EDIT
//
// ==================================================

function openEditModal(name) {
  if (!name) {
    return
  }

  const exists = state.assets.some(
    (asset) => asset.name === name
  )

  if (!exists) {
    return
  }

  state.editing = name

  state.modalOpen = true

  resetUploadState()

  render()

  requestAnimationFrame(() => {
    const input = document.querySelector('#user-icon-file')

    input?.focus()
  })
}

// ==================================================
//
// CLOSE MODAL
//
// ==================================================

function closeModal() {
  if (state.uploading) {
    return
  }

  state.editing = null

  state.modalOpen = false

  resetUploadState()

  render()
}

// ==================================================
//
// FORM ERROR
//
// ==================================================

function showFormError(form, message) {
  const error = form.querySelector('[data-form-error]')

  if (!error) {
    return
  }

  error.textContent = message || ''

  error.hidden = !message
}

// ==================================================
//
// SET FILE
//
// ==================================================

function setSelectedFile(file, form = null) {
  if (!file) {
    return
  }

  if (!isAllowedFile(file)) {
    if (form) {
      showFormError(
        form,
        'Selecione um arquivo SVG ou GIF.'
      )
    }

    return
  }

  state.selectedFile = file

  if (state.uploadMethod === 'file') {
    const nameInput = form?.elements?.name

    if (nameInput && !nameInput.value.trim()) {
      nameInput.value = normalizeIconName(file.name)
    }
  }

  render()

  requestAnimationFrame(() => {
    const currentForm = document.querySelector(
      '[data-form="icon"]'
    )

    if (currentForm) {
      showFormError(currentForm, '')
    }
  })
}

// ==================================================
//
// CREATE
//
// ==================================================

async function createIcon(form) {
  const nameInput = form.elements.name

  const name = nameInput?.value?.trim() || ''

  if (!name) {
    throw new Error('Informe o nome do ícone.')
  }

  const file = getUploadFile()

  if (!file) {
    throw new Error('Selecione um arquivo ou cole um SVG.')
  }

  if (!isAllowedFile(file)) {
    throw new Error('O arquivo precisa ser SVG ou GIF.')
  }

  const formData = new FormData()

  formData.append('name', name)

  formData.append('file', file)

  await request('/api/user/assets/icons', {
    method: 'POST',
    body: formData,
  })
}

// ==================================================
//
// REPLACE
//
// ==================================================

async function replaceIcon(name, form) {
  const file = getUploadFile()

  if (!file) {
    throw new Error('Selecione o novo arquivo SVG ou GIF.')
  }

  if (!isAllowedFile(file)) {
    throw new Error('O arquivo precisa ser SVG ou GIF.')
  }

  const formData = new FormData()

  formData.append('file', file)

  await request(
    `/api/user/assets/icons/${encodeURIComponent(name)}`,
    {
      method: 'PUT',
      body: formData,
    }
  )
}

// ==================================================
//
// DELETE
//
// ==================================================

async function deleteIcon(name) {
  const confirmed = window.confirm(
    `Deseja realmente excluir o ícone "${name}"?`
  )

  if (!confirmed) {
    return
  }

  try {
    await request(
      `/api/user/assets/icons/${encodeURIComponent(name)}`,
      {
        method: 'DELETE',
      }
    )

    await loadIcons()

    render()
  } catch (error) {
    window.alert(
      error?.message || 'Não foi possível excluir o ícone.'
    )
  }
}

// ==================================================
//
// FORM SUBMIT
//
// ==================================================

async function handleFormSubmit(form) {
  if (state.uploading) {
    return
  }

  state.uploading = true

  showFormError(form, '')

  const submitButton = form.querySelector(
    '.user-asset-form__submit'
  )

  if (submitButton) {
    submitButton.disabled = true

    submitButton.textContent =
      state.editing !== null
        ? 'Substituindo...'
        : 'Adicionando...'
  }

  try {
    if (state.editing !== null) {
      await replaceIcon(state.editing, form)
    } else {
      await createIcon(form)
    }

    await loadIcons()

    state.editing = null

    state.modalOpen = false

    resetUploadState()

    render()
  } catch (error) {
    showFormError(
      form,
      error?.message || 'Não foi possível salvar o ícone.'
    )
  } finally {
    state.uploading = false
  }
}

// ==================================================
//
// CHOOSE FILE
//
// ==================================================

function chooseFile() {
  const input = document.querySelector('#user-icon-file')

  input?.click()
}

// ==================================================
//
// FILE CHANGE
//
// ==================================================

function handleFileChange(event) {
  const input = event.target.closest('#user-icon-file')

  if (!input) {
    return
  }

  const file = input.files?.[0]

  if (!file) {
    return
  }

  const form = input.closest('[data-form="icon"]')

  setSelectedFile(file, form)
}

// ==================================================
//
// DRAG
//
// ==================================================

function handleDragOver(event) {
  const dropzone = event.target.closest('[data-dropzone]')

  if (!dropzone) {
    return
  }

  event.preventDefault()

  if (!state.dragActive) {
    state.dragActive = true

    dropzone.classList.add('is-dragging')
  }
}

function handleDragLeave(event) {
  const dropzone = event.target.closest('[data-dropzone]')

  if (!dropzone) {
    return
  }

  const related = event.relatedTarget

  if (related && dropzone.contains(related)) {
    return
  }

  state.dragActive = false

  dropzone.classList.remove('is-dragging')
}

function handleDrop(event) {
  const dropzone = event.target.closest('[data-dropzone]')

  if (!dropzone) {
    return
  }

  event.preventDefault()

  state.dragActive = false

  const file = event.dataTransfer?.files?.[0]

  if (!file) {
    return
  }

  const form = dropzone.closest('[data-form="icon"]')

  setSelectedFile(file, form)
}

// ==================================================
//
// SVG INPUT
//
// ==================================================

function handleSvgInput(event) {
  const input = event.target.closest('[data-svg-input]')

  if (!input) {
    return
  }

  state.svgText = input.value
}

// ==================================================
//
// EVENTS
//
// ==================================================

function handleClick(event) {
  const actionElement =
    event.target.closest('[data-action]')

  if (!actionElement) {
    return
  }

  const action = actionElement.dataset.action

  if (action === 'open-upload') {
    openCreateModal()

    return
  }

  if (action === 'close-modal') {
    closeModal()

    return
  }

  if (action === 'choose-file') {
    chooseFile()

    return
  }

  if (action === 'remove-file') {
    state.selectedFile = null

    render()

    return
  }

  if (action === 'method-file') {
    state.uploadMethod = 'file'

    render()

    return
  }

  if (action === 'method-svg') {
    state.uploadMethod = 'svg'

    render()

    requestAnimationFrame(() => {
      document.querySelector('[data-svg-input]')?.focus()
    })

    return
  }

  if (action === 'edit') {
    const name = actionElement.dataset.name

    if (name) {
      openEditModal(name)
    }

    return
  }

  if (action === 'delete') {
    const name = actionElement.dataset.name

    if (name) {
      deleteIcon(name)
    }
  }
}

// ==================================================
//
// FORM EVENTS
//
// ==================================================

function handleSubmit(event) {
  const form = event.target.closest('[data-form="icon"]')

  if (!form) {
    return
  }

  event.preventDefault()

  handleFormSubmit(form)
}

// ==================================================
//
// KEYBOARD
//
// ==================================================

function handleKeyDown(event) {
  if (event.key === 'Escape' && state.modalOpen) {
    closeModal()
  }
}

// ==================================================
//
// INITIALIZE
//
// ==================================================

export async function renderIcons() {
  if (!state.initialized) {
    state.initialized = true

    document.addEventListener('click', handleClick)

    document.addEventListener('submit', handleSubmit)

    document.addEventListener('keydown', handleKeyDown)

    document.addEventListener('change', handleFileChange)

    document.addEventListener('input', handleSvgInput)

    document.addEventListener('dragover', handleDragOver)

    document.addEventListener('dragleave', handleDragLeave)

    document.addEventListener('drop', handleDrop)
  }

  const container = document.querySelector(
    '[data-dashboard-view="icons"]'
  )

  if (!container) {
    return
  }

  state.loading = true

  render()

  try {
    await loadIcons()
  } catch (error) {
    state.assets = []

    console.error(
      '[NEXO USER] Erro ao carregar ícones:',
      error
    )
  } finally {
    state.loading = false

    render()
  }
}

// ==================================================
//
// DEFAULT EXPORT
//
// ==================================================

export default {
  renderIcons,
}

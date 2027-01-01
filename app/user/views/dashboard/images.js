// ==================================================
// NEXO USER
// DASHBOARD
// IMAGES
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import {
  getAssets,
  createAsset,
  replaceAsset,
  deleteAsset,
} from '../../api/assets.js'

// ==================================================
// HELPERS
// ==================================================

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;')
}

function getImageUrl(asset) {
  if (
    asset &&
    typeof asset.url === 'string' &&
    asset.url.trim()
  ) {
    return asset.url
  }

  if (
    asset &&
    typeof asset.publicUrl === 'string' &&
    asset.publicUrl.trim()
  ) {
    return asset.publicUrl
  }

  return ''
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

function getFileType(asset) {
  if (
    asset &&
    typeof asset.mime === 'string' &&
    asset.mime.trim()
  ) {
    return asset.mime
  }

  return 'Imagem'
}

// ==================================================
// STATE
// ==================================================

let state = {
  assets: [],
  loading: false,
  submitting: false,

  modalOpen: false,

  editing: null,

  selectedFile: null,
  previewUrl: null,

  nameError: '',
  fileError: '',
  formError: '',
}

// ==================================================
// PREVIEW
// ==================================================

function revokePreviewUrl() {
  if (state.previewUrl) {
    URL.revokeObjectURL(state.previewUrl)
  }

  state.previewUrl = null
}

function createPreviewUrl(file) {
  revokePreviewUrl()

  if (!(file instanceof File)) {
    return
  }

  state.previewUrl = URL.createObjectURL(file)
}

// ==================================================
// FORM
// ==================================================

function resetForm() {
  revokePreviewUrl()

  state.modalOpen = false
  state.editing = null
  state.selectedFile = null

  state.submitting = false

  state.nameError = ''
  state.fileError = ''
  state.formError = ''
}

function openCreateForm() {
  revokePreviewUrl()

  state.modalOpen = true
  state.editing = null
  state.selectedFile = null

  state.nameError = ''
  state.fileError = ''
  state.formError = ''

  render()

  requestAnimationFrame(() => {
    document
      .querySelector('[data-user-image-name]')
      ?.focus()
  })
}

function openReplaceForm(name) {
  revokePreviewUrl()

  state.modalOpen = true
  state.editing = name
  state.selectedFile = null

  state.nameError = ''
  state.fileError = ''
  state.formError = ''

  render()

  requestAnimationFrame(() => {
    document.querySelector('[data-image-dropzone]')?.focus()
  })
}

// ==================================================
// VALIDATION
// ==================================================

function validateName(name) {
  const value = String(name ?? '').trim()

  if (!value) {
    return 'Informe um nome para a imagem.'
  }

  if (value.length > 80) {
    return 'O nome pode ter no máximo 80 caracteres.'
  }

  if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
    return (
      'Use apenas letras, números, hífen (-) ou ' +
      'sublinhado (_).'
    )
  }

  return ''
}

function validateFile(file) {
  if (!(file instanceof File)) {
    return 'Selecione uma imagem.'
  }

  if (!file.type || !file.type.startsWith('image/')) {
    return 'O arquivo selecionado não é uma imagem válida.'
  }

  return ''
}

function validateForm() {
  state.nameError = ''
  state.fileError = ''
  state.formError = ''

  const nameInput = document.querySelector(
    '[data-user-image-name]'
  )

  const name = nameInput?.value?.trim() || ''

  if (!state.editing) {
    state.nameError = validateName(name)

    if (state.nameError) {
      return false
    }
  }

  state.fileError = validateFile(state.selectedFile)

  if (state.fileError) {
    return false
  }

  return true
}

// ==================================================
// CARD
// ==================================================

function renderAssetCard(asset) {
  const name =
    typeof asset?.name === 'string' ? asset.name : ''

  const url = getImageUrl(asset)

  const mime = getFileType(asset)

  const size = formatFileSize(asset?.size)

  return `
    <article
      class="user-image-card"
    >

      <div class="user-image-card__preview">

        ${
          url
            ? `
              <img
                src="${escapeHtml(url)}"
                alt="${escapeHtml(name)}"
                loading="lazy"
              >
            `
            : `
              <div class="user-image-card__no-preview">
                <span>Imagem</span>
              </div>
            `
        }

        <div class="user-image-card__overlay">

          <button
            type="button"
            class="user-image-card__overlay-button"
            data-image-replace="${escapeHtml(name)}"
          >
            Substituir
          </button>

        </div>

      </div>

      <div class="user-image-card__content">

        <div class="user-image-card__info">

          <div
            class="user-image-card__name"
            title="${escapeHtml(name)}"
          >
            ${escapeHtml(name)}
          </div>

          <div class="user-image-card__meta">

            <span>
              ${escapeHtml(mime)}
            </span>

            ${
              size
                ? `
                  <span>
                    ${escapeHtml(size)}
                  </span>
                `
                : ''
            }

          </div>

        </div>

        <div class="user-image-card__actions">

          <button
            type="button"
            class="btn btn-danger"
            data-image-delete="${escapeHtml(name)}"
          >
            Excluir
          </button>

        </div>

      </div>

    </article>
  `
}

// ==================================================
// EMPTY
// ==================================================

function renderEmpty() {
  return `
    <div class="user-images-empty">

      <div class="user-images-empty__icon">
        ▧
      </div>

      <h3 class="user-images-empty__title">
        Sua galeria está vazia
      </h3>

      <p class="user-images-empty__description">
        Adicione sua primeira imagem para começar
        a montar seu perfil.
      </p>

      <button
        type="button"
        class="btn btn-primary"
        data-image-add
      >
        + Adicionar imagem
      </button>

    </div>
  `
}

// ==================================================
// LOADING
// ==================================================

function renderLoading() {
  return `
    <div class="user-images-loading">

      <div class="user-images-loading__spinner"></div>

      <span>
        Carregando imagens...
      </span>

    </div>
  `
}

// ==================================================
// MODAL
// ==================================================

function renderModal() {
  const editing = state.editing !== null

  const title = editing
    ? 'Substituir imagem'
    : 'Adicionar imagem'

  const description = editing
    ? 'Escolha uma nova imagem para substituir o arquivo atual.'
    : 'Envie uma imagem para adicioná-la à sua galeria.'

  const nameValue = editing ? state.editing : ''

  return `
    <div
      class="user-image-modal"
      data-image-modal
    >

      <div
        class="user-image-modal__backdrop"
        data-image-modal-close
      ></div>

      <div
        class="user-image-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-image-modal-title"
      >

        <div class="user-image-form">

          <div class="user-image-form__header">

            <div>

              <h3 id="user-image-modal-title">
                ${escapeHtml(title)}
              </h3>

              <p>
                ${escapeHtml(description)}
              </p>

            </div>

            <button
              type="button"
              class="user-image-form__close"
              data-image-modal-close
              aria-label="Fechar"
            >
              ×
            </button>

          </div>

          <div class="user-image-form__body">

            ${
              editing
                ? `
                  <div class="user-image-form__current">

                    <span class="user-image-form__current-label">
                      Imagem selecionada
                    </span>

                    <strong>
                      ${escapeHtml(state.editing)}
                    </strong>

                  </div>
                `
                : `
                  <div class="user-image-field">

                    <label
                      for="user-image-name"
                      class="user-image-field__label"
                    >
                      Nome da imagem
                      <span>*</span>
                    </label>

                    <input
                      id="user-image-name"
                      type="text"
                      class="user-image-field__input ${
                        state.nameError ? 'is-error' : ''
                      }"
                      data-user-image-name
                      maxlength="80"
                      autocomplete="off"
                      placeholder="ex.: foto-perfil"
                      value="${escapeHtml(nameValue)}"
                    >

                    ${
                      state.nameError
                        ? `
                          <div class="user-image-field__error">
                            ${escapeHtml(state.nameError)}
                          </div>
                        `
                        : `
                          <div class="user-image-field__help">
                            Use letras, números, hífen (-) ou
                            sublinhado (_).
                          </div>
                        `
                    }

                  </div>
                `
            }

            <div class="user-image-field">

              <label class="user-image-field__label">
                Arquivo
                <span>*</span>
              </label>

              <div
                class="user-image-dropzone ${
                  state.selectedFile ? 'has-file' : ''
                } ${state.fileError ? 'is-error' : ''}"
                data-image-dropzone
                tabindex="0"
                role="button"
                aria-label="Selecionar imagem"
              >

                <input
                  type="file"
                  accept="image/*"
                  data-user-image-file
                  hidden
                >

                ${
                  state.selectedFile && state.previewUrl
                    ? `
                      <div class="user-image-dropzone__preview">

                        <img
                          src="${escapeHtml(
                            state.previewUrl
                          )}"
                          alt="Pré-visualização"
                        >

                      </div>
                    `
                    : `
                      <div class="user-image-dropzone__icon">
                        +
                      </div>
                    `
                }

                <div class="user-image-dropzone__content">

                  ${
                    state.selectedFile
                      ? `
                        <strong>
                          ${escapeHtml(
                            state.selectedFile.name
                          )}
                        </strong>

                        <span>
                          ${escapeHtml(
                            formatFileSize(
                              state.selectedFile.size
                            )
                          )}
                        </span>
                      `
                      : `
                        <strong>
                          Arraste uma imagem aqui
                        </strong>

                        <span>
                          ou clique para selecionar
                        </span>
                      `
                  }

                </div>

              </div>

              ${
                state.fileError
                  ? `
                    <div class="user-image-field__error">
                      ${escapeHtml(state.fileError)}
                    </div>
                  `
                  : `
                    <div class="user-image-field__help">
                      JPG, PNG, WebP, GIF, AVIF e outros
                      formatos de imagem compatíveis.
                    </div>
                  `
              }

            </div>

            ${
              state.formError
                ? `
                  <div class="user-image-form__error">
                    ${escapeHtml(state.formError)}
                  </div>
                `
                : ''
            }

          </div>

          <div class="user-image-form__footer">

            <button
              type="button"
              class="btn btn-secondary"
              data-image-modal-close
              ${state.submitting ? 'disabled' : ''}
            >
              Cancelar
            </button>

            <button
              type="button"
              class="btn btn-primary"
              data-image-submit
              ${state.submitting ? 'disabled' : ''}
            >
              ${
                state.submitting
                  ? 'Salvando...'
                  : editing
                    ? 'Substituir imagem'
                    : 'Adicionar imagem'
              }
            </button>

          </div>

        </div>

      </div>

    </div>
  `
}

// ==================================================
// RENDER
// ==================================================

function render() {
  const panel = document.querySelector(
    '[data-user-images-panel]'
  )

  if (!panel) {
    return
  }

  if (state.loading) {
    panel.innerHTML = renderLoading()

    return
  }

  panel.innerHTML = `
    <div class="user-images">

      <header class="user-images__header">

        <div class="user-images__header-content">

          <div>

            <h2 class="user-images__title">
              Imagens
            </h2>

            <p class="user-images__description">
              Gerencie as imagens utilizadas no seu perfil.
            </p>

          </div>

          <div class="user-images__header-actions">

            <span class="user-images__count">
              ${state.assets.length}
              ${
                state.assets.length === 1
                  ? 'imagem'
                  : 'imagens'
              }
            </span>

            <button
              type="button"
              class="btn btn-primary"
              data-image-add
              ${state.modalOpen ? 'disabled' : ''}
            >
              + Adicionar imagem
            </button>

          </div>

        </div>

      </header>

      ${
        state.assets.length
          ? `
            <section class="user-images-gallery">

              ${state.assets.map(renderAssetCard).join('')}

            </section>
          `
          : renderEmpty()
      }

      ${state.modalOpen ? renderModal() : ''}

    </div>
  `

  bindEvents(panel)
}

// ==================================================
// LOAD
// ==================================================

async function loadAssets() {
  state.loading = true
  render()

  try {
    state.assets = await getAssets('images')
  } catch (error) {
    state.assets = []

    console.error('Erro ao carregar imagens:', error)
  } finally {
    state.loading = false
    render()
  }
}

// ==================================================
// FILE
// ==================================================

function selectFile(file) {
  if (!(file instanceof File)) {
    return
  }

  state.fileError = ''
  state.formError = ''

  const error = validateFile(file)

  if (error) {
    state.selectedFile = null

    revokePreviewUrl()

    state.fileError = error

    render()

    return
  }

  state.selectedFile = file

  createPreviewUrl(file)

  render()
}

// ==================================================
// SUBMIT
// ==================================================

async function submitForm() {
  if (state.submitting) {
    return
  }

  if (!validateForm()) {
    render()

    requestAnimationFrame(() => {
      if (state.nameError) {
        document
          .querySelector('[data-user-image-name]')
          ?.focus()
      } else {
        document
          .querySelector('[data-image-dropzone]')
          ?.focus()
      }
    })

    return
  }

  const name =
    state.editing ||
    document
      .querySelector('[data-user-image-name]')
      ?.value?.trim()

  if (!name) {
    state.nameError = 'Informe um nome para a imagem.'

    render()

    requestAnimationFrame(() => {
      document
        .querySelector('[data-user-image-name]')
        ?.focus()
    })

    return
  }

  state.submitting = true
  state.formError = ''

  render()

  try {
    if (state.editing) {
      await replaceAsset({
        type: 'images',
        name,
        file: state.selectedFile,
      })
    } else {
      await createAsset({
        type: 'images',
        name,
        file: state.selectedFile,
      })
    }

    resetForm()

    await loadAssets()
  } catch (error) {
    state.submitting = false

    state.formError =
      error?.message || 'Não foi possível salvar a imagem.'

    render()
  }
}

// ==================================================
// DELETE
// ==================================================

async function handleDelete(name) {
  if (!name) {
    return
  }

  const confirmed = window.confirm(
    `Excluir a imagem "${name}"?\n\n` +
      'Essa ação não poderá ser desfeita.'
  )

  if (!confirmed) {
    return
  }

  try {
    await deleteAsset({
      type: 'images',
      name,
    })

    await loadAssets()
  } catch (error) {
    window.alert(
      error?.message || 'Não foi possível excluir a imagem.'
    )
  }
}

// ==================================================
// CLOSE MODAL
// ==================================================

function closeModal() {
  if (state.submitting) {
    return
  }

  resetForm()
  render()
}

// ==================================================
// KEYBOARD
// ==================================================

function handleKeydown(event) {
  if (event.key === 'Escape' && state.modalOpen) {
    closeModal()
  }
}

// ==================================================
// EVENTS
// ==================================================

function bindEvents(panel) {
  panel
    .querySelectorAll('[data-image-add]')
    .forEach((button) => {
      button.addEventListener('click', openCreateForm)
    })

  panel
    .querySelectorAll('[data-image-submit]')
    .forEach((button) => {
      button.addEventListener('click', submitForm)
    })

  panel
    .querySelectorAll('[data-image-replace]')
    .forEach((button) => {
      button.addEventListener('click', () => {
        openReplaceForm(button.dataset.imageReplace)
      })
    })

  panel
    .querySelectorAll('[data-image-delete]')
    .forEach((button) => {
      button.addEventListener('click', () => {
        handleDelete(button.dataset.imageDelete)
      })
    })

  panel
    .querySelectorAll('[data-image-modal-close]')
    .forEach((button) => {
      button.addEventListener('click', closeModal)
    })

  const fileInput = panel.querySelector(
    '[data-user-image-file]'
  )

  const dropzone = panel.querySelector(
    '[data-image-dropzone]'
  )

  if (fileInput) {
    fileInput.addEventListener('change', () => {
      const file = fileInput.files?.[0]

      if (file) {
        selectFile(file)
      }
    })
  }

  if (dropzone && fileInput) {
    dropzone.addEventListener('click', () => {
      fileInput.click()
    })

    dropzone.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault()

        fileInput.click()
      }
    })

    dropzone.addEventListener('dragover', (event) => {
      event.preventDefault()
      event.stopPropagation()

      dropzone.classList.add('is-dragging')
    })

    dropzone.addEventListener('dragleave', (event) => {
      event.preventDefault()
      event.stopPropagation()

      dropzone.classList.remove('is-dragging')
    })

    dropzone.addEventListener('drop', (event) => {
      event.preventDefault()
      event.stopPropagation()

      dropzone.classList.remove('is-dragging')

      const file = event.dataTransfer?.files?.[0]

      if (file) {
        selectFile(file)
      }
    })
  }

  const nameInput = panel.querySelector(
    '[data-user-image-name]'
  )

  if (nameInput) {
    nameInput.addEventListener('input', () => {
      state.nameError = ''
      state.formError = ''

      nameInput.classList.remove('is-error')
    })

    nameInput.addEventListener('keydown', (event) => {
      if (event.key === 'Enter') {
        event.preventDefault()

        submitForm()
      }
    })
  }
}

// ==================================================
// PUBLIC
// ==================================================

export function renderImages(container) {
  if (!container) {
    return
  }

  document.removeEventListener('keydown', handleKeydown)

  document.addEventListener('keydown', handleKeydown)

  revokePreviewUrl()

  state = {
    assets: [],
    loading: false,
    submitting: false,

    modalOpen: false,

    editing: null,

    selectedFile: null,
    previewUrl: null,

    nameError: '',
    fileError: '',
    formError: '',
  }

  container.innerHTML = `
    <div data-user-images-panel></div>
  `

  loadAssets()
}

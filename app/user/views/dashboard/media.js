// ==================================================
// NEXO USER
// DASHBOARD
// MEDIA
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import { setHtml } from '../../utils/dom.js'

import { escapeHtml } from '../../utils/html.js'

import {
  listUserAssets,
  uploadUserAsset,
  replaceUserAsset,
  deleteUserAsset,
} from '../../api/assets.js'

// ==================================================
// CONSTANTS
// ==================================================

const MAX_FILE_SIZE = 100 * 1024 * 1024

const MEDIA_TYPES = {
  video: {
    label: 'Vídeos',

    singular: 'vídeo',

    accept: [
      'video/mp4',
      'video/webm',
      'video/ogg',
      'video/quicktime',
    ],

    extensions: ['.mp4', '.webm', '.ogg', '.ogv', '.mov'],
  },

  audio: {
    label: 'Áudios',

    singular: 'áudio',

    accept: [
      'audio/mpeg',
      'audio/mp3',
      'audio/wav',
      'audio/ogg',
      'audio/webm',
      'audio/mp4',
      'audio/aac',
      'audio/flac',
    ],

    extensions: [
      '.mp3',
      '.wav',
      '.ogg',
      '.oga',
      '.webm',
      '.m4a',
      '.aac',
      '.flac',
    ],
  },
}

// ==================================================
// STATE
// ==================================================

const state = {
  assets: [],

  modal: {
    open: false,

    mode: 'create',

    type: 'video',

    name: '',

    asset: null,

    file: null,

    source: 'file',

    loading: false,

    error: '',
  },

  loading: false,

  error: '',
}

// ==================================================
// HELPERS
// ==================================================

function normalizeType(type) {
  return type === 'audio' ? 'audio' : 'video'
}

function getMediaType(asset) {
  if (!asset) {
    return 'video'
  }

  if (
    asset.type === 'audio' ||
    asset.mediaType === 'audio'
  ) {
    return 'audio'
  }

  return 'video'
}

function getFileExtension(name = '') {
  const value = String(name).toLowerCase()

  const index = value.lastIndexOf('.')

  if (index === -1) {
    return ''
  }

  return value.slice(index)
}

function formatFileSize(bytes) {
  const value = Number(bytes)

  if (!Number.isFinite(value) || value <= 0) {
    return '0 B'
  }

  if (value < 1024) {
    return `${value} B`
  }

  if (value < 1024 * 1024) {
    return `${(value / 1024).toFixed(1)} KB`
  }

  if (value < 1024 * 1024 * 1024) {
    return `${(value / (1024 * 1024)).toFixed(1)} MB`
  }

  return `${(value / (1024 * 1024 * 1024)).toFixed(1)} GB`
}

function getAssetName(asset) {
  return asset?.name || asset?.filename || asset?.file || ''
}

function getAssetUrl(asset) {
  return asset?.url || asset?.src || asset?.path || ''
}

function getAssetSize(asset) {
  return asset?.size || asset?.bytes || 0
}

function getAssetTypeLabel(type) {
  return MEDIA_TYPES[type]?.singular || 'mídia'
}

function isAllowedFile(file, type) {
  if (!file) {
    return false
  }

  const config = MEDIA_TYPES[type]

  if (!config) {
    return false
  }

  const mime = String(file.type || '').toLowerCase()

  const extension = getFileExtension(file.name)

  return (
    config.accept.includes(mime) ||
    config.extensions.includes(extension)
  )
}

function validateFile(file, type) {
  if (!file) {
    return 'Selecione um arquivo.'
  }

  if (!isAllowedFile(file, type)) {
    return `O arquivo selecionado não é um ${getAssetTypeLabel(type)} válido.`
  }

  if (file.size > MAX_FILE_SIZE) {
    return 'O arquivo não pode ultrapassar 100 MB.'
  }

  return ''
}

function getAccept(type) {
  const config = MEDIA_TYPES[type]

  if (!config) {
    return ''
  }

  return [...config.accept, ...config.extensions].join(',')
}

function getEmptyIcon(type) {
  return type === 'audio' ? '♫' : '▶'
}

// ==================================================
// API
// ==================================================

async function loadMedia() {
  state.loading = true

  state.error = ''

  render()

  try {
    const result = await listUserAssets('media')

    const assets = Array.isArray(result)
      ? result
      : Array.isArray(result?.assets)
        ? result.assets
        : []

    state.assets = assets.map((asset) => ({
      ...asset,

      type: getMediaType(asset),
    }))
  } catch (error) {
    console.error('Erro ao carregar mídias:', error)

    state.error =
      error?.message ||
      'Não foi possível carregar as mídias.'
  } finally {
    state.loading = false

    render()
  }
}

// ==================================================
// FILTER
// ==================================================

function getAssetsByType(type) {
  return state.assets.filter(
    (asset) => getMediaType(asset) === type
  )
}

// ==================================================
// CARD
// ==================================================

function renderVideoPreview(asset) {
  const url = getAssetUrl(asset)

  if (!url) {
    return `

      <div
        class="user-media-card__placeholder"
      >

        <span aria-hidden="true">
          ▶
        </span>

      </div>

    `
  }

  return `

    <video
      class="user-media-card__video"
      src="${escapeHtml(url)}"
      controls
      preload="metadata"
    ></video>

  `
}

function renderAudioPreview(asset) {
  const url = getAssetUrl(asset)

  if (!url) {
    return `

      <div
        class="user-media-card__placeholder"
      >

        <span aria-hidden="true">
          ♫
        </span>

      </div>

    `
  }

  return `

    <div
      class="user-media-card__audio"
    >

      <div
        class="user-media-card__audio-icon"
        aria-hidden="true"
      >
        ♫
      </div>

      <audio
        class="user-media-card__audio-player"
        src="${escapeHtml(url)}"
        controls
        preload="metadata"
      ></audio>

    </div>

  `
}

function renderMediaCard(asset) {
  const type = getMediaType(asset)

  const name = getAssetName(asset)

  const size = getAssetSize(asset)

  const extension = getFileExtension(name)

  return `

    <article
      class="user-media-card"
      data-media-card
      data-media-type="${escapeHtml(type)}"
    >

      <div
        class="user-media-card__preview"
      >

        ${
          type === 'audio'
            ? renderAudioPreview(asset)
            : renderVideoPreview(asset)
        }

      </div>

      <div
        class="user-media-card__body"
      >

        <div
          class="user-media-card__header"
        >

          <div
            class="user-media-card__identity"
          >

            <strong
              class="user-media-card__name"
            >
              ${escapeHtml(name)}
            </strong>

            <span
              class="user-media-card__type"
            >
              ${escapeHtml(extension || type)}
            </span>

          </div>

          <button
            type="button"
            class="user-media-card__menu"
            data-action="media-menu"
            data-name="${escapeHtml(name)}"
            aria-label="Mais opções"
          >
            ⋮
          </button>

        </div>

        <div
          class="user-media-card__meta"
        >

          <span>
            ${escapeHtml(getAssetTypeLabel(type))}
          </span>

          ${
            size
              ? `

                <span
                  aria-hidden="true"
                >
                  •
                </span>

                <span>
                  ${formatFileSize(size)}
                </span>

              `
              : ''
          }

        </div>

        <div
          class="user-media-card__actions"
        >

          <button
            type="button"
            class="user-media-card__button"
            data-action="replace-media"
            data-type="${escapeHtml(type)}"
            data-name="${escapeHtml(name)}"
          >
            Substituir
          </button>

          <button
            type="button"
            class="user-media-card__button
                   user-media-card__button--danger"
            data-action="delete-media"
            data-type="${escapeHtml(type)}"
            data-name="${escapeHtml(name)}"
          >
            Excluir
          </button>

        </div>

      </div>

    </article>

  `
}

// ==================================================
// SECTION
// ==================================================

function renderMediaSection(type) {
  const assets = getAssetsByType(type)

  const config = MEDIA_TYPES[type]

  return `

    <section
      class="user-media-section"
      data-media-section="${escapeHtml(type)}"
    >

      <header
        class="user-media-section__header"
      >

        <div
          class="user-media-section__heading"
        >

          <span
            class="user-media-section__icon"
            aria-hidden="true"
          >
            ${getEmptyIcon(type)}
          </span>

          <div>

            <h2
              class="user-media-section__title"
            >
              ${escapeHtml(config.label)}
            </h2>

            <p
              class="user-media-section__description"
            >

              ${
                type === 'video'
                  ? 'Gerencie os vídeos utilizados no seu Nexo.'
                  : 'Gerencie os áudios utilizados no seu Nexo.'
              }

            </p>

          </div>

        </div>

        <button
          type="button"
          class="user-media-section__add"
          data-action="add-media"
          data-type="${escapeHtml(type)}"
        >

          <span aria-hidden="true">
            +
          </span>

          Adicionar
          ${escapeHtml(config.singular)}

        </button>

      </header>

      ${
        assets.length
          ? `

            <div
              class="user-media-grid"
            >

              ${assets.map(renderMediaCard).join('')}

            </div>

          `
          : `

            <div
              class="user-media-empty"
            >

              <div
                class="user-media-empty__icon"
                aria-hidden="true"
              >
                ${getEmptyIcon(type)}
              </div>

              <h3>

                Nenhum
                ${escapeHtml(config.singular)}

              </h3>

              <p>

                Adicione seu primeiro
                ${escapeHtml(config.singular)}
                para utilizá-lo no Nexo.

              </p>

            </div>

          `
      }

    </section>

  `
}

// ==================================================
// MODAL
// ==================================================

function renderFileInfo() {
  const file = state.modal.file

  if (!file) {
    return ''
  }

  return `

    <div
      class="user-media-upload__file"
    >

      <div
        class="user-media-upload__file-icon"
        aria-hidden="true"
      >

        ${state.modal.type === 'audio' ? '♫' : '▶'}

      </div>

      <div
        class="user-media-upload__file-info"
      >

        <strong>
          ${escapeHtml(file.name)}
        </strong>

        <span>
          ${formatFileSize(file.size)}
        </span>

      </div>

      <button
        type="button"
        class="user-media-upload__file-remove"
        data-action="clear-media-file"
        aria-label="Remover arquivo"
      >
        ×
      </button>

    </div>

  `
}

function renderUploadArea() {
  const type = state.modal.type

  const config = MEDIA_TYPES[type]

  return `

    <div class="user-media-upload">

      <div
        class="
          user-media-dropzone
          ${
            state.modal.file
              ? 'user-media-dropzone--selected'
              : ''
          }
        "
        data-media-dropzone
        data-type="${escapeHtml(type)}"
        role="button"
        tabindex="0"
      >

        <div
          class="user-media-dropzone__icon"
          aria-hidden="true"
        >
          ${type === 'audio' ? '♫' : '▶'}
        </div>

        <strong
          class="user-media-dropzone__title"
        >

          Arraste e solte seu
          ${escapeHtml(config.singular)}
          aqui

        </strong>

        <span
          class="user-media-dropzone__description"
        >
          ou escolha um arquivo no computador
        </span>

        <button
          type="button"
          class="user-media-dropzone__button"
          data-action="choose-media-file"
        >
          Escolher no computador
        </button>

        <span
          class="user-media-dropzone__formats"
        >

          ${config.extensions.join(', ')}

          · máximo 100 MB

        </span>

        <input
          type="file"
          class="user-media-dropzone__input"
          data-media-file-input
          accept="${escapeHtml(getAccept(type))}"
        />

      </div>

      ${renderFileInfo()}

    </div>

  `
}

function renderModal() {
  if (!state.modal.open) {
    return ''
  }

  const type = state.modal.type

  const config = MEDIA_TYPES[type]

  const isEdit = state.modal.mode === 'edit'

  return `

    <div
      class="user-media-modal"
      data-media-modal
    >

      <div
        class="user-media-modal__backdrop"
        data-action="close-media-modal"
      ></div>

      <div
        class="user-media-modal__dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby="user-media-modal-title"
      >

        <header
          class="user-media-modal__header"
        >

          <div>

            <span
              class="user-media-modal__eyebrow"
            >

              ${isEdit ? 'Substituir mídia' : 'Nova mídia'}

            </span>

            <h2
              id="user-media-modal-title"
              class="user-media-modal__title"
            >

              ${isEdit ? 'Atualizar' : 'Adicionar'}

              ${escapeHtml(config.singular)}

            </h2>

          </div>

          <button
            type="button"
            class="user-media-modal__close"
            data-action="close-media-modal"
            aria-label="Fechar"
          >
            ×
          </button>

        </header>

        <form
          class="user-media-form"
          data-media-form
        >

          ${
            isEdit
              ? `

                <div
                  class="user-media-current"
                >

                  <span
                    class="user-media-current__label"
                  >
                    Arquivo atual
                  </span>

                  <strong>
                    ${escapeHtml(
                      getAssetName(state.modal.asset)
                    )}
                  </strong>

                </div>

              `
              : `

                <label
                  class="user-media-field"
                >

                  <span
                    class="user-media-field__label"
                  >
                    Nome da mídia
                  </span>

                  <input
                    type="text"
                    name="name"
                    class="user-media-field__input"
                    value="${escapeHtml(state.modal.name)}"
                    maxlength="80"
                    placeholder="ex.: video-apresentacao"
                    required
                  />

                  <span
                    class="user-media-field__hint"
                  >

                    Use apenas o nome do arquivo,
                    sem a extensão.

                  </span>

                </label>

              `
          }

          ${renderUploadArea()}

          ${
            state.modal.error
              ? `

                <div
                  class="user-media-form__error"
                  role="alert"
                >

                  ${escapeHtml(state.modal.error)}

                </div>

              `
              : ''
          }

          <footer
            class="user-media-form__actions"
          >

            <button
              type="button"
              class="user-media-form__cancel"
              data-action="close-media-modal"
              ${state.modal.loading ? 'disabled' : ''}
            >
              Cancelar
            </button>

            <button
              type="submit"
              class="user-media-form__submit"
              ${state.modal.loading ? 'disabled' : ''}
            >

              ${
                state.modal.loading
                  ? 'Enviando...'
                  : isEdit
                    ? 'Substituir mídia'
                    : 'Adicionar mídia'
              }

            </button>

          </footer>

        </form>

      </div>

    </div>

  `
}

// ==================================================
// MAIN RENDER
// ==================================================

function render() {
  const root = document.querySelector(
    '[data-dashboard-view="media"]'
  )

  if (!root) {
    return
  }

  if (state.loading) {
    setHtml(
      root,
      `

        <div
          class="user-media-loading"
        >
          Carregando mídias...
        </div>

      `
    )

    return
  }

  if (state.error) {
    setHtml(
      root,
      `

        <div
          class="user-media-error"
        >

          <strong>
            Não foi possível carregar as mídias.
          </strong>

          <p>
            ${escapeHtml(state.error)}
          </p>

          <button
            type="button"
            data-action="reload-media"
          >
            Tentar novamente
          </button>

        </div>

      `
    )

    return
  }

  setHtml(
    root,
    `

      <div class="user-media-page">

        <header
          class="user-media-header"
        >

          <div
            class="user-media-header__content"
          >

            <span
              class="user-media-header__eyebrow"
            >
              Assets
            </span>

            <h1
              class="user-media-header__title"
            >
              Mídia
            </h1>

            <p
              class="user-media-header__description"
            >

              Gerencie os vídeos e áudios
              utilizados no seu Nexo.

            </p>

          </div>

        </header>

        <div
          class="user-media-content"
        >

          ${renderMediaSection('video')}

          ${renderMediaSection('audio')}

        </div>

      </div>

      ${renderModal()}

    `
  )
}

// ==================================================
// MODAL CONTROL
// ==================================================

function openCreateModal(type) {
  state.modal = {
    open: true,

    mode: 'create',

    type: normalizeType(type),

    name: '',

    asset: null,

    file: null,

    source: 'file',

    loading: false,

    error: '',
  }

  render()

  requestAnimationFrame(() => {
    document
      .querySelector('.user-media-field__input')
      ?.focus()
  })
}

function openEditModal(type, name) {
  const asset = state.assets.find(
    (item) =>
      getMediaType(item) === type &&
      getAssetName(item) === name
  )

  if (!asset) {
    return
  }

  state.modal = {
    open: true,

    mode: 'edit',

    type: normalizeType(type),

    name,

    asset,

    file: null,

    source: 'file',

    loading: false,

    error: '',
  }

  render()
}

function closeModal() {
  if (state.modal.loading) {
    return
  }

  resetModal()
}

function resetModal() {
  state.modal = {
    open: false,

    mode: 'create',

    type: 'video',

    name: '',

    asset: null,

    file: null,

    source: 'file',

    loading: false,

    error: '',
  }

  render()
}

// ==================================================
// FILE
// ==================================================

function selectFile(file, type) {
  const error = validateFile(file, type)

  if (error) {
    state.modal.error = error

    state.modal.file = null

    render()

    return
  }

  state.modal.file = file

  state.modal.source = 'file'

  state.modal.error = ''

  render()
}

function clearFile() {
  state.modal.file = null

  state.modal.error = ''

  render()
}

function getFormFile(form) {
  if (state.modal.file) {
    return state.modal.file
  }

  const input = form.querySelector(
    '[data-media-file-input]'
  )

  return input?.files?.[0] || null
}

// ==================================================
// CRUD
// ==================================================

async function submitMedia(form) {
  state.modal.loading = true

  state.modal.error = ''

  render()

  try {
    const type = state.modal.type

    const file = getFormFile(form)

    const fileError = validateFile(file, type)

    if (fileError) {
      throw new Error(fileError)
    }

    if (state.modal.mode === 'create') {
      const name = form.elements.name?.value?.trim() || ''

      if (!name) {
        throw new Error('O nome da mídia é obrigatório.')
      }

      await uploadUserAsset('media', file, name)
    } else {
      await replaceUserAsset(
        'media',
        state.modal.asset.name,
        file
      )
    }

    // --------------------------------------------
    // SUCCESS
    // --------------------------------------------

    state.modal.loading = false

    resetModal()

    await loadMedia()
  } catch (error) {
    state.modal.loading = false

    state.modal.error =
      error?.message || 'Não foi possível salvar a mídia.'

    render()
  }
}

async function removeMedia(type, name) {
  const label = getAssetTypeLabel(type)

  const confirmed = window.confirm(
    `Deseja realmente excluir este ${label}?\n\n${name}`
  )

  if (!confirmed) {
    return
  }

  try {
    await deleteUserAsset('media', name)

    await loadMedia()
  } catch (error) {
    window.alert(
      error?.message || 'Não foi possível excluir a mídia.'
    )
  }
}

// ==================================================
// EVENTS
// ==================================================

function handleClick(event) {
  const actionElement =
    event.target.closest('[data-action]')

  if (!actionElement) {
    return
  }

  const action = actionElement.dataset.action

  if (action === 'add-media') {
    openCreateModal(actionElement.dataset.type)

    return
  }

  if (action === 'replace-media') {
    openEditModal(
      actionElement.dataset.type,
      actionElement.dataset.name
    )

    return
  }

  if (action === 'delete-media') {
    removeMedia(
      actionElement.dataset.type,
      actionElement.dataset.name
    )

    return
  }

  if (action === 'choose-media-file') {
    event.preventDefault()

    document
      .querySelector('[data-media-file-input]')
      ?.click()

    return
  }

  if (action === 'clear-media-file') {
    clearFile()

    return
  }

  if (action === 'close-media-modal') {
    closeModal()

    return
  }

  if (action === 'reload-media') {
    loadMedia()
  }
}

function handleChange(event) {
  const input = event.target.closest(
    '[data-media-file-input]'
  )

  if (!input) {
    return
  }

  const file = input.files?.[0]

  if (!file) {
    return
  }

  selectFile(file, state.modal.type)
}

function handleDragOver(event) {
  const dropzone = event.target.closest(
    '[data-media-dropzone]'
  )

  if (!dropzone) {
    return
  }

  event.preventDefault()

  dropzone.classList.add('user-media-dropzone--dragging')
}

function handleDragLeave(event) {
  const dropzone = event.target.closest(
    '[data-media-dropzone]'
  )

  if (!dropzone) {
    return
  }

  if (
    event.relatedTarget &&
    dropzone.contains(event.relatedTarget)
  ) {
    return
  }

  dropzone.classList.remove('user-media-dropzone--dragging')
}

function handleDrop(event) {
  const dropzone = event.target.closest(
    '[data-media-dropzone]'
  )

  if (!dropzone) {
    return
  }

  event.preventDefault()

  dropzone.classList.remove('user-media-dropzone--dragging')

  const file = event.dataTransfer?.files?.[0]

  if (!file) {
    return
  }

  selectFile(file, normalizeType(dropzone.dataset.type))
}

function handleSubmit(event) {
  const form = event.target.closest('[data-media-form]')

  if (!form) {
    return
  }

  event.preventDefault()

  submitMedia(form)
}

function handleKeydown(event) {
  if (event.key === 'Escape' && state.modal.open) {
    closeModal()
  }
}

// ==================================================
// PUBLIC
// ==================================================

export async function renderMedia() {
  render()

  await loadMedia()
}

// ==================================================
// EVENTS
// ==================================================

document.addEventListener('click', handleClick)

document.addEventListener('change', handleChange)

document.addEventListener('dragover', handleDragOver)

document.addEventListener('dragleave', handleDragLeave)

document.addEventListener('drop', handleDrop)

document.addEventListener('submit', handleSubmit)

document.addEventListener('keydown', handleKeydown)

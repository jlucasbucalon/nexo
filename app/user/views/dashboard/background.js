// ==================================================
// NEXO USER
// BACKGROUND MODEL
// ==================================================

// ==================================================
// IMPORTS
// ==================================================

import { apiUrl, API_CREDENTIALS } from '../../api/base.js'

import { setHtml } from '../../utils/dom.js'

import { escapeHtml } from '../../utils/html.js'

import {
  getAppearance,
  updateAppearance,
} from '../../api/appearance.js'

// ==================================================
// DEFAULT
// ==================================================

// --------------------------------------------------
// DEFAULT BACKGROUND MODEL
// --------------------------------------------------

const DEFAULT_BACKGROUND_MODEL = {
  component: 'background-color',
  appearance: {
    light: {},
    dark: {},
  },
}

// ==================================================
// STATE
// ==================================================

let appearanceState = null

let modelsState = null

let backgroundState = null

let availableBackgroundModels = []

export function normalizeAvailableBackgroundModels(models) {
  const entries = Array.isArray(models)
    ? models.map((model, index) => [String(index), model])
    : models?.background &&
        typeof models.background === 'object' &&
        !Array.isArray(models.background)
      ? Object.entries(models.background)
      : []

  return entries
    .map(([key, value]) => {
      if (
        !value ||
        typeof value !== 'object' ||
        Array.isArray(value)
      ) {
        return null
      }

      const model =
        typeof value.model === 'string' && value.model.trim()
          ? value.model.trim()
          : key
      const category =
        typeof value.category === 'string' && value.category.trim()
          ? value.category.trim()
          : 'background'
      const component =
        typeof value.component === 'string' &&
        value.component.trim()
          ? value.component.trim()
          : `${category}-${model}`

      if (
        category !== 'background' ||
        !/^[a-zA-Z0-9_-]+$/.test(model) ||
        !/^[a-zA-Z0-9_-]+$/.test(component) ||
        typeof value.title !== 'string' ||
        !value.title.trim()
      ) {
        return null
      }

      return {
        component,
        category,
        model,
        title: value.title.trim(),
        description:
          typeof value.description === 'string'
            ? value.description.trim()
            : '',
        appearance:
          value.appearance &&
          typeof value.appearance === 'object' &&
          !Array.isArray(value.appearance)
            ? structuredClone(value.appearance)
            : {},
      }
    })
    .filter(Boolean)
}

// ==================================================
// NORMALIZE
// ==================================================

// --------------------------------------------------
// NORMALIZE BACKGROUND MODEL
// --------------------------------------------------

function normalizeBackgroundModel(background) {
  if (
    !background ||
    typeof background !== 'object' ||
    Array.isArray(background)
  ) {
    return {
      ...DEFAULT_BACKGROUND_MODEL,
      appearance: {
        light: {},
        dark: {},
      },
    }
  }

  const appearance =
    background.appearance &&
    typeof background.appearance === 'object' &&
    !Array.isArray(background.appearance)
      ? background.appearance
      : {}

  return {
    ...background,

    component:
      typeof background.component === 'string' &&
      background.component.trim()
        ? background.component.trim()
        : DEFAULT_BACKGROUND_MODEL.component,

    appearance: {
      ...appearance,
    },
  }
}

// ==================================================
// MODEL DISCOVERY
// ==================================================

// --------------------------------------------------
// LOAD BACKGROUND MODELS
// --------------------------------------------------

async function loadBackgroundModels() {
  const response = await fetch(
    apiUrl('/api/user/models?category=background'),
    {
      method: 'GET',
      credentials: API_CREDENTIALS,
      headers: {
        Accept: 'application/json',
      },
    }
  )

  let data = null

  try {
    data = await response.json()
  } catch {
    data = null
  }

  if (!response.ok) {
    throw new Error(
      data?.error ||
        'Não foi possível carregar os modelos de fundo.'
    )
  }

  if (
    !data ||
    typeof data !== 'object' ||
    Array.isArray(data)
  ) {
    throw new Error(
      'A resposta dos modelos de fundo é inválida.'
    )
  }

  if (
    !Array.isArray(data.models) &&
    (!data.models?.background ||
      typeof data.models.background !== 'object' ||
      Array.isArray(data.models.background))
  ) {
    throw new Error(
      'A lista de modelos de fundo é inválida.'
    )
  }

  return normalizeAvailableBackgroundModels(data.models)
}

// ==================================================
// HELPERS
// ==================================================

// --------------------------------------------------
// GET SOLID COLOR
// --------------------------------------------------

function getSolidColor(background, theme = 'light') {
  const appearance = background?.appearance

  // ----------------------------------------------
  // NEW MODEL STRUCTURE
  // ----------------------------------------------

  const themeColor = appearance?.[theme]?.['--bg-color']

  if (
    typeof themeColor === 'string' &&
    /^#[0-9a-fA-F]{6}$/.test(themeColor.trim())
  ) {
    return themeColor.trim()
  }

  // ----------------------------------------------
  // LEGACY STRUCTURE
  // ----------------------------------------------

  const legacyColor = appearance?.color

  if (
    theme === 'light' &&
    typeof legacyColor === 'string' &&
    /^#[0-9a-fA-F]{6}$/.test(legacyColor.trim())
  ) {
    return legacyColor.trim()
  }

  // ----------------------------------------------
  // DEFAULT
  // ----------------------------------------------

  return '#ffffff'
}

// --------------------------------------------------
// UPDATE SOLID COLOR
// --------------------------------------------------

function updateSolidColor(background, color, theme = 'both') {
  const current = normalizeBackgroundModel(background)

  const currentAppearance =
    current.appearance &&
    typeof current.appearance === 'object'
      ? current.appearance
      : {}

  const currentLight =
    currentAppearance.light &&
    typeof currentAppearance.light === 'object' &&
    !Array.isArray(currentAppearance.light)
      ? currentAppearance.light
      : {}

  const currentDark =
    currentAppearance.dark &&
    typeof currentAppearance.dark === 'object' &&
    !Array.isArray(currentAppearance.dark)
      ? currentAppearance.dark
      : {}

  return {
    ...current,

    appearance: {
      ...currentAppearance,

      light:
        theme === 'dark'
          ? currentLight
          : {
              ...currentLight,
              '--bg-color': color,
            },

      dark:
        theme === 'light'
          ? currentDark
          : {
              ...currentDark,
              '--bg-color': color,
            },
    },
  }
}

// --------------------------------------------------
// FIND BACKGROUND MODEL
// --------------------------------------------------

function findBackgroundModel(component) {
  if (typeof component !== 'string' || !component.trim()) {
    return null
  }

  return (
    availableBackgroundModels.find(
      (model) => model.component === component
    ) || null
  )
}

// --------------------------------------------------
// GET MODEL TITLE
// --------------------------------------------------

function getBackgroundModelTitle(component) {
  const model = findBackgroundModel(component)

  if (model) {
    return model.title
  }

  return 'Modelo não encontrado'
}

// ==================================================
// BACKGROUND MODELS HTML
// ==================================================

// --------------------------------------------------
// CREATE BACKGROUND MODELS HTML
// --------------------------------------------------

function createBackgroundModelsHtml(selectedComponent, background) {
  if (
    !Array.isArray(availableBackgroundModels) ||
    availableBackgroundModels.length === 0
  ) {
    return `
      <div class="nexo-background-models-empty">
        <p>
          Nenhum modelo de fundo disponível.
        </p>
      </div>
    `
  }

  return availableBackgroundModels
    .map((model) => {
      const selected = model.component === selectedComponent
      const previewColor =
        selected && model.component === background.component
          ? getSolidColor(background)
          : getSolidColor({
              appearance: model.appearance,
            })

      return `
        <button
          type="button"
          class="nexo-background-style-card ${
            selected ? 'is-selected' : ''
          }"
          aria-pressed="${selected}"
          data-background-model="${escapeHtml(
            model.component
          )}"
        >
          <span
            class="nexo-background-style-preview"
            style="--preview-color: ${escapeHtml(previewColor)}"
            data-background-preview="${escapeHtml(
              model.component
            )}"
            aria-hidden="true"
          ></span>

          <span
            class="nexo-background-style-content"
          >
            <strong>
              ${escapeHtml(model.title)}
            </strong>
            ${
              model.description
                ? `<span>${escapeHtml(model.description)}</span>`
                : ''
            }
          </span>
          <span class="nexo-background-style-selected">
            ${selected ? 'Selecionado' : 'Selecionar'}
          </span>
        </button>
      `
    })
    .join('')
}

// ==================================================
// CUSTOMIZATION
// ==================================================

// --------------------------------------------------
// CREATE COLOR SETTINGS
// --------------------------------------------------

function createColorControl(theme, label, color) {
  const id = `background-color-${theme}`

  return `
    <div class="nexo-form-field nexo-background-color-field">
      <label for="${id}">
        ${escapeHtml(label)}
      </label>

      <div class="nexo-background-color-control">
        <input
          id="${id}"
          type="color"
          value="${escapeHtml(color)}"
          data-background-color-picker="${theme}"
        />

        <input
          id="${id}-text"
          type="text"
          value="${escapeHtml(color)}"
          placeholder="#ffffff"
          autocomplete="off"
          maxlength="7"
          aria-label="${escapeHtml(`${label}, código hexadecimal`)}"
          data-background-color-text="${theme}"
        />
      </div>
    </div>
  `
}

function createColorSettingsHtml(background, themeAware = false) {
  const colorControls = themeAware
    ? [
        createColorControl(
          'light',
          'Cor para o tema claro',
          getSolidColor(background, 'light')
        ),
        createColorControl(
          'dark',
          'Cor para o tema escuro',
          getSolidColor(background, 'dark')
        ),
      ].join('')
    : createColorControl(
        'both',
        'Cor do fundo',
        getSolidColor(background)
      )

  return `
    <div class="nexo-background-settings">

      <div
        class="nexo-background-settings-header"
      >
        <div>
          <h3>
            Personalização
          </h3>

          <p>
            ${
              themeAware
                ? 'Defina cores diferentes para os temas claro e escuro.'
                : 'Escolha a cor usada nos temas claro e escuro.'
            }
          </p>
        </div>
      </div>

      <div class="nexo-background-color-fields">
        ${colorControls}
      </div>

    </div>
  `
}

// --------------------------------------------------
// CREATE UNAVAILABLE SETTINGS
// --------------------------------------------------

function createUnavailableSettingsHtml(component) {
  const model = findBackgroundModel(component)

  const label = model?.title || 'Este modelo'

  return `
    <div class="nexo-background-settings">

      <div
        class="nexo-background-settings-header"
      >
        <div>

          <h3>
            Personalização
          </h3>

          <p>
            As opções de personalização de
            ${escapeHtml(label)}
            ainda não estão disponíveis.
          </p>

        </div>
      </div>

    </div>
  `
}

// --------------------------------------------------
// CREATE MODEL SETTINGS
// --------------------------------------------------

function createSettingsHtml(background) {
  // ----------------------------------------------
  // CURRENT MODEL
  // ----------------------------------------------

  const model = findBackgroundModel(background.component)

  // ----------------------------------------------
  // MODEL NOT AVAILABLE
  // ----------------------------------------------

  if (!model) {
    return createUnavailableSettingsHtml(
      background.component
    )
  }

  // ----------------------------------------------
  // COLOR MODEL
  // ----------------------------------------------

  if (model.component === 'background-color') {
    return createColorSettingsHtml(background)
  }

  if (model.component === 'background-map') {
    return createColorSettingsHtml(background, true)
  }

  // ----------------------------------------------
  // OTHER MODELS
  // ----------------------------------------------

  return createUnavailableSettingsHtml(background.component)
}

// ==================================================
// RENDER
// ==================================================

// --------------------------------------------------
// RENDER BACKGROUND VIEW
// --------------------------------------------------

function render(root) {
  const background =
    normalizeBackgroundModel(backgroundState)

  backgroundState = background

  setHtml(
    root,
    `
      <section
        class="nexo-dashboard-appearance-background"
      >

        <header
          class="nexo-dashboard-section-header"
        >
          <div>

            <h1>
              Fundo
            </h1>

            <p>
              Escolha o modelo e personalize o
              fundo da sua página.
            </p>

          </div>
        </header>

        <div class="nexo-background-section">

          <div
            class="nexo-background-section-header"
          >
            <div>

              <h2>
                Escolha um modelo
              </h2>

              <p>
                Selecione o modelo de fundo que
                deseja utilizar.
              </p>

            </div>
          </div>

          <div
            class="nexo-background-styles"
          >
            ${createBackgroundModelsHtml(
              background.component,
              background
            )}
          </div>

        </div>

        <div
          class="nexo-background-customization"
        >
          ${createSettingsHtml(background)}
        </div>

        <div class="nexo-background-actions">

          <button
            type="button"
            class="user-button"
            data-background-save
          >
            Salvar alterações
          </button>

          <p
            class="nexo-background-status"
            data-background-status
            role="status"
            aria-live="polite"
            hidden
          ></p>

        </div>

      </section>
    `
  )

  bindEvents(root)
}

// ==================================================
// EVENTS
// ==================================================

// --------------------------------------------------
// BIND EVENTS
// --------------------------------------------------

function bindEvents(root) {
  // ----------------------------------------------
  // MODEL BUTTONS
  // ----------------------------------------------

  const modelButtons = root.querySelectorAll(
    '[data-background-model]'
  )

  modelButtons.forEach((button) => {
    button.addEventListener('click', () => {
      const component = button.dataset.backgroundModel

      // ----------------------------------------
      // VERIFY MODEL
      // ----------------------------------------

      const model = findBackgroundModel(component)

      if (!model) {
        return
      }

      // ----------------------------------------
      // UPDATE STATE
      // ----------------------------------------

      const current = normalizeBackgroundModel(backgroundState)

      backgroundState = {
        ...current,
        component: model.component,
        appearance:
          current.component === model.component
            ? current.appearance
            : structuredClone(model.appearance),
      }

      // ----------------------------------------
      // RENDER
      // ----------------------------------------

      render(root)
    })
  })

  // ----------------------------------------------
  // COLOR
  // ----------------------------------------------

  root
    .querySelectorAll('[data-background-color-picker]')
    .forEach((colorInput) => {
      const theme = colorInput.dataset.backgroundColorPicker
      const colorTextInput = root.querySelector(
        `[data-background-color-text="${theme}"]`
      )

      if (!colorTextInput) {
        return
      }

      colorInput.addEventListener('input', () => {
        backgroundState = updateSolidColor(
          backgroundState,
          colorInput.value,
          theme
        )
        colorTextInput.value = colorInput.value
        colorTextInput.removeAttribute('aria-invalid')
        updateSelectedPreview(root, theme)
      })

      colorTextInput.addEventListener('input', () => {
        const color = colorTextInput.value.trim()

        if (!/^#[0-9a-fA-F]{6}$/.test(color)) {
          colorTextInput.setAttribute('aria-invalid', 'true')
          return
        }

        colorTextInput.removeAttribute('aria-invalid')
        backgroundState = updateSolidColor(
          backgroundState,
          color,
          theme
        )
        colorInput.value = color
        updateSelectedPreview(root, theme)
      })
    })

  // ----------------------------------------------
  // SAVE
  // ----------------------------------------------

  const saveButton = root.querySelector(
    '[data-background-save]'
  )

  if (saveButton) {
    saveButton.addEventListener('click', async () => {
      await handleSave(root, saveButton)
    })
  }
}

function updateSelectedPreview(root, theme) {
  const selectedColor = getSolidColor(
    backgroundState,
    theme === 'both' ? 'light' : theme
  )

  root
    .querySelectorAll('[data-background-preview]')
    .forEach((preview) => {
      if (
        preview.dataset.backgroundPreview ===
        backgroundState.component
      ) {
        preview.style.setProperty(
          '--preview-color',
          selectedColor
        )
      }
    })
}

// ==================================================
// SAVE
// ==================================================

// --------------------------------------------------
// HANDLE SAVE
// --------------------------------------------------

async function handleSave(root, button) {
  const status = root.querySelector('[data-background-status]')

  if (root.querySelector('[aria-invalid="true"]')) {
    if (status) {
      status.textContent =
        'Corrija o código de cor antes de salvar.'
      status.hidden = false
    }

    return
  }

  if (!appearanceState || !modelsState) {
    if (status) {
      status.textContent =
        'Não foi possível preparar as alterações para salvar.'
      status.hidden = false
    }

    return
  }

  const originalText = button.textContent

  button.disabled = true

  button.textContent = 'Salvando...'

  try {
    // --------------------------------------------
    // NORMALIZE BACKGROUND
    // --------------------------------------------

    const background =
      normalizeBackgroundModel(backgroundState)

    // --------------------------------------------
    // VERIFY MODEL
    // --------------------------------------------

    const model = findBackgroundModel(background.component)

    if (!model) {
      throw new Error(
        'O modelo de fundo selecionado não está disponível.'
      )
    }

    // --------------------------------------------
    // UPDATE MODELS
    // --------------------------------------------

    const nextModels = {
      ...modelsState,
      background,
    }

    // --------------------------------------------
    // UPDATE CONFIG
    // --------------------------------------------

    const nextConfig = {
      ...appearanceState,
      models: nextModels,
    }

    // --------------------------------------------
    // SAVE
    // --------------------------------------------

    const response = await updateAppearance(nextConfig)

    // --------------------------------------------
    // RESPONSE APPEARANCE
    // --------------------------------------------

    const updatedAppearance =
      response?.appearance || appearanceState

    // --------------------------------------------
    // RESPONSE MODELS
    // --------------------------------------------

    const updatedModels = response?.models || nextModels

    // --------------------------------------------
    // UPDATE STATE
    // --------------------------------------------

    appearanceState = {
      ...updatedAppearance,
    }

    modelsState = {
      ...updatedModels,
    }

    backgroundState = normalizeBackgroundModel(
      modelsState.background
    )

    // --------------------------------------------
    // CALLBACK
    // --------------------------------------------

    if (status) {
      status.textContent = 'Aparência salva.'
      status.hidden = false
    }

    setTimeout(() => {
      if (!button.isConnected) {
        return
      }

      button.textContent = originalText
    }, 1200)
  } catch (error) {
    console.error('Erro ao salvar o fundo:', error)

    if (status) {
      status.textContent =
        error?.message || 'Não foi possível salvar a aparência.'
      status.hidden = false
    }

    setTimeout(() => {
      if (!button.isConnected) {
        return
      }

      button.textContent = originalText
    }, 1800)
  } finally {
    button.disabled = false
  }
}

// ==================================================
// RENDER VIEW
// ==================================================

// --------------------------------------------------
// RENDER BACKGROUND
// --------------------------------------------------

export async function renderBackground(
  root,
  { onSaved } = {}
) {
  if (!root) {
    return
  }

  try {
    // --------------------------------------------
    // LOAD CONFIG
    // --------------------------------------------

    const response = await getAppearance()

    // --------------------------------------------
    // APPEARANCE
    // --------------------------------------------

    appearanceState =
      response &&
      typeof response === 'object' &&
      !Array.isArray(response)
        ? response.appearance || {}
        : {}

    // --------------------------------------------
    // MODELS
    // --------------------------------------------

    modelsState =
      response &&
      typeof response === 'object' &&
      !Array.isArray(response) &&
      response.models &&
      typeof response.models === 'object' &&
      !Array.isArray(response.models)
        ? response.models
        : {}

    // --------------------------------------------
    // DISCOVER BACKGROUND MODELS
    // --------------------------------------------

    availableBackgroundModels = await loadBackgroundModels()

    // --------------------------------------------
    // BACKGROUND
    // --------------------------------------------

    backgroundState = normalizeBackgroundModel(
      modelsState.background
    )

    // --------------------------------------------
    // CURRENT MODEL
    // --------------------------------------------

    const currentModel = findBackgroundModel(
      backgroundState.component
    )

    // --------------------------------------------
    // FALLBACK
    // --------------------------------------------

    /*
      Se o modelo salvo não existir mais entre
      os Models descobertos, NÃO inventamos um
      modelo antigo.

      Apenas selecionamos o primeiro Model
      descoberto para que exista uma seleção
      válida na interface.

      Isso NÃO é salvo automaticamente.
    */

    if (
      !currentModel &&
      availableBackgroundModels.length > 0
    ) {
      backgroundState = {
        ...backgroundState,

        component: availableBackgroundModels[0].component,
      }
    }

    // --------------------------------------------
    // RENDER
    // --------------------------------------------

    render(root)

    // --------------------------------------------
    // SAVE CALLBACK
    // --------------------------------------------

    if (onSaved) {
      const saveButton = root.querySelector(
        '[data-background-save]'
      )

      if (saveButton) {
        saveButton.addEventListener('click', () => {
          onSaved({
            ...appearanceState,

            models: {
              ...modelsState,

              background:
                normalizeBackgroundModel(backgroundState),
            },
          })
        })
      }
    }
  } catch (error) {
    console.error(
      'Erro ao carregar a configuração do fundo:',
      error
    )

    availableBackgroundModels = []

    setHtml(
      root,
      `
        <section
          class="nexo-dashboard-appearance-background"
        >

          <header
            class="nexo-dashboard-section-header"
          >
            <div>

              <h1>
                Fundo
              </h1>

              <p>
                Não foi possível carregar as
                configurações dos modelos de fundo.
              </p>

            </div>
          </header>

        </section>
      `
    )
  }
}

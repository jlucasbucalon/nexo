// ==================================================
// NEXO USER
// DASHBOARD APPEARANCE VIEW
// ==================================================

import {
  getAppearance,
  updateAppearance,
} from '../../api/appearance.js'

import { setHtml } from '../../utils/dom.js'

import { escapeHtml } from '../../utils/html.js'

// ==================================================
// DEFAULTS
// ==================================================

const DEFAULT_APPEARANCE = {
  header: {
    style: 'default',
    settings: {},
  },

  menu: {
    style: 'default',
    settings: {},
  },

  home: {
    style: 'default',
    settings: {},
    links: [],
  },

  footer: {
    style: 'default',
    settings: {},
  },

  animations: {
    scroll: {
      enabled: true,
      mode: 'smooth',

      custom: {
        ease: 0.4,
        stepMin: 1,
        stepMax: 60,
      },
    },

    fade: {
      enabled: true,
      duration: 300,
      useTranslate: true,
      translateValue: '5px',
    },
  },
}

// ==================================================
// COMPONENT DEFINITIONS
// ==================================================

const COMPONENTS = {
  header: {
    label: 'Header',

    description: 'Configure o cabeçalho do seu Nexo.',
  },

  menu: {
    label: 'Menu',

    description:
      'Configure o menu de navegação do seu Nexo.',
  },

  home: {
    label: 'Home',

    description:
      'Configure a aparência da página inicial do seu Nexo.',
  },

  footer: {
    label: 'Footer',

    description: 'Configure o rodapé do seu Nexo.',
  },
}

// ==================================================
// HELPERS
// ==================================================

function cloneDefaultAppearance() {
  return structuredClone(DEFAULT_APPEARANCE)
}

function normalizeComponent(component, fallback) {
  const value =
    component &&
    typeof component === 'object' &&
    !Array.isArray(component)
      ? component
      : {}

  return {
    ...structuredClone(fallback),

    ...value,

    style:
      typeof value.style === 'string' && value.style.trim()
        ? value.style.trim()
        : fallback.style,

    settings:
      value.settings &&
      typeof value.settings === 'object' &&
      !Array.isArray(value.settings)
        ? structuredClone(value.settings)
        : structuredClone(fallback.settings),
  }
}

function normalizeAppearance(appearance) {
  const defaults = cloneDefaultAppearance()

  const source =
    appearance &&
    typeof appearance === 'object' &&
    !Array.isArray(appearance)
      ? appearance
      : {}

  const home =
    source.home &&
    typeof source.home === 'object' &&
    !Array.isArray(source.home)
      ? source.home
      : {}

  return {
    header: normalizeComponent(
      source.header,
      defaults.header
    ),

    menu: normalizeComponent(source.menu, defaults.menu),

    home: {
      ...normalizeComponent(home, defaults.home),

      links: Array.isArray(home.links)
        ? structuredClone(home.links)
        : [],
    },

    footer: normalizeComponent(
      source.footer,
      defaults.footer
    ),

    animations: {
      scroll: {
        enabled:
          source?.animations?.scroll?.enabled ??
          defaults.animations.scroll.enabled,

        mode:
          typeof source?.animations?.scroll?.mode ===
          'string'
            ? source.animations.scroll.mode
            : defaults.animations.scroll.mode,

        custom: {
          ease:
            source?.animations?.scroll?.custom?.ease ??
            defaults.animations.scroll.custom.ease,

          stepMin:
            source?.animations?.scroll?.custom?.stepMin ??
            defaults.animations.scroll.custom.stepMin,

          stepMax:
            source?.animations?.scroll?.custom?.stepMax ??
            defaults.animations.scroll.custom.stepMax,
        },
      },

      fade: {
        enabled:
          source?.animations?.fade?.enabled ??
          defaults.animations.fade.enabled,

        duration:
          source?.animations?.fade?.duration ??
          defaults.animations.fade.duration,

        useTranslate:
          source?.animations?.fade?.useTranslate ??
          defaults.animations.fade.useTranslate,

        translateValue:
          typeof source?.animations?.fade
            ?.translateValue === 'string'
            ? source.animations.fade.translateValue
            : defaults.animations.fade.translateValue,
      },
    },
  }
}

function escapeAttribute(value) {
  return escapeHtml(value)
}

// ==================================================
// SECTION NORMALIZATION
// ==================================================

function normalizeSection(section) {
  const aliases = {
    appearance: 'appearance-home',

    home: 'appearance-home',

    header: 'appearance-header',

    menu: 'appearance-menu',

    footer: 'appearance-footer',

    animations: 'appearance-animations',
  }

  return aliases[section] || section
}

// ==================================================
// RENDER DASHBOARD APPEARANCE
// ==================================================

export async function renderDashboardAppearance(
  root,
  {
    appearance = null,
    section = 'appearance-home',
    onSaved,
  } = {}
) {
  if (!root) {
    throw new Error(
      'O elemento raiz da aplicação é obrigatório.'
    )
  }

  let currentAppearance = appearance

  const currentSection = normalizeSection(section)

  // ==================================================
  // LOAD APPEARANCE
  // ==================================================

  if (!currentAppearance) {
    try {
      const result = await getAppearance()

      currentAppearance =
        result?.appearance || result?.data || result || null
    } catch (error) {
      setHtml(
        root,
        `
          <section class="user-panel">

            <div
              class="
                user-panel__message
                user-panel__message--error
              "
            >
              ${escapeHtml(
                error?.message ||
                  'Não foi possível carregar a aparência.'
              )}
            </div>

          </section>
        `
      )

      return root
    }
  }

  currentAppearance = normalizeAppearance(currentAppearance)

  // ==================================================
  // COMPONENT KEY
  // ==================================================

  function getComponentKey() {
    if (currentSection === 'appearance-header') {
      return 'header'
    }

    if (currentSection === 'appearance-menu') {
      return 'menu'
    }

    if (currentSection === 'appearance-home') {
      return 'home'
    }

    if (currentSection === 'appearance-footer') {
      return 'footer'
    }

    return null
  }

  // ==================================================
  // COMPONENT EDITOR
  // ==================================================

  function renderComponentEditor(componentKey) {
    const definition = COMPONENTS[componentKey]

    const value = currentAppearance[componentKey]

    if (!definition || !value) {
      return `
        <section class="user-panel">

          <div class="user-panel__message">
            Não foi possível carregar
            este editor.
          </div>

        </section>
      `
    }

    return `
      <section
        class="user-appearance"
        data-editor="${escapeAttribute(componentKey)}"
      >

        <!-- ====================================== -->
        <!-- HEADER -->
        <!-- ====================================== -->

        <header
          class="user-appearance__section-header"
        >

          <div>

            <span
              class="
                user-appearance__section-description
              "
            >
              Aparência
            </span>

            <h1
              class="
                user-appearance__section-title
              "
            >
              ${escapeHtml(definition.label)}
            </h1>

            <p
              class="
                user-appearance__section-description
              "
            >
              ${escapeHtml(definition.description)}
            </p>

          </div>

        </header>

        <!-- ====================================== -->
        <!-- STYLE -->
        <!-- ====================================== -->

        <section
          class="user-appearance__section"
        >

          <div
            class="
              user-appearance__section-header
            "
          >

            <div>

              <h2
                class="
                  user-appearance__section-title
                "
              >
                Estilo
              </h2>

              <p
                class="
                  user-appearance__section-description
                "
              >
                Escolha o estilo visual
                deste componente.
              </p>

            </div>

          </div>

          <div
            class="
              user-appearance__style
            "
          >

            <div
              class="user-form__field"
            >

              <label>
                Estilo atual
              </label>

              <select
                class="
                  user-appearance__select
                "
                data-style-component="${escapeAttribute(
                  componentKey
                )}"
              >

                <option
                  value="default"
                  ${
                    value.style === 'default'
                      ? 'selected'
                      : ''
                  }
                >
                  Padrão
                </option>

                ${
                  value.style !== 'default' && value.style
                    ? `
                      <option
                        value="${escapeAttribute(
                          value.style
                        )}"
                        selected
                      >
                        ${escapeHtml(value.style)}
                      </option>
                    `
                    : ''
                }

              </select>

            </div>

          </div>

        </section>

        <!-- ====================================== -->
        <!-- SETTINGS -->
        <!-- ====================================== -->

        <section
          class="user-appearance__section"
        >

          <div
            class="
              user-appearance__section-header
            "
          >

            <div>

              <h2
                class="
                  user-appearance__section-title
                "
              >
                Personalização
              </h2>

              <p
                class="
                  user-appearance__section-description
                "
              >
                As opções específicas do
                estilo escolhido aparecerão
                aqui.
              </p>

            </div>

          </div>

          <div
            class="
              user-appearance__settings-empty
            "
          >

            <p>
              Este estilo ainda não possui
              opções de personalização
              configuradas.
            </p>

          </div>

        </section>

        <!-- ====================================== -->
        <!-- ACTIONS -->
        <!-- ====================================== -->

        <div
          class="user-appearance__actions"
        >

          <button
            type="button"
            class="
              user-button
              user-button--primary
            "
            data-action="save"
          >
            Salvar alterações
          </button>

          <span
            class="
              user-appearance__status
            "
            data-role="status"
            hidden
          ></span>

        </div>

      </section>
    `
  }

  // ==================================================
  // ANIMATIONS EDITOR
  // ==================================================

  function renderAnimationsEditor() {
    const animations = currentAppearance.animations

    return `
      <section
        class="user-appearance"
        data-editor="animations"
      >

        <!-- ====================================== -->
        <!-- HEADER -->
        <!-- ====================================== -->

        <header
          class="
            user-appearance__section-header
          "
        >

          <div>

            <span
              class="
                user-appearance__section-description
              "
            >
              Aparência
            </span>

            <h1
              class="
                user-appearance__section-title
              "
            >
              Animações
            </h1>

            <p
              class="
                user-appearance__section-description
              "
            >
              Configure o comportamento
              das animações do seu Nexo.
            </p>

          </div>

        </header>

        <!-- ====================================== -->
        <!-- SCROLL -->
        <!-- ====================================== -->

        <section
          class="
            user-appearance__section
          "
        >

          <div
            class="
              user-appearance__section-header
            "
          >

            <div>

              <h2
                class="
                  user-appearance__section-title
                "
              >
                Rolagem
              </h2>

              <p
                class="
                  user-appearance__section-description
                "
              >
                Configure o comportamento
                da rolagem da página.
              </p>

            </div>

          </div>

          <label
            class="
              user-appearance__toggle
            "
          >

            <div
              class="
                user-appearance__toggle-info
              "
            >

              <strong
                class="
                  user-appearance__toggle-title
                "
              >
                Rolagem suave
              </strong>

              <span
                class="
                  user-appearance__toggle-description
                "
              >
                Ativa a rolagem suave
                da página.
              </span>

            </div>

            <input
              type="checkbox"
              class="
                user-appearance__checkbox
              "
              data-animation="scroll-enabled"
              ${animations.scroll.enabled ? 'checked' : ''}
            />

          </label>

          <div
            class="user-form__field"
          >

            <label
              for="appearance-scroll-mode"
            >
              Modo de rolagem
            </label>

            <select
              id="appearance-scroll-mode"
              class="
                user-appearance__select
              "
              data-animation="scroll-mode"
            >

              <option
                value="smooth"
                ${
                  animations.scroll.mode === 'smooth'
                    ? 'selected'
                    : ''
                }
              >
                Suave
              </option>

              <option
                value="native"
                ${
                  animations.scroll.mode === 'native'
                    ? 'selected'
                    : ''
                }
              >
                Nativa
              </option>

            </select>

          </div>

        </section>

        <!-- ====================================== -->
        <!-- FADE -->
        <!-- ====================================== -->

        <section
          class="
            user-appearance__section
          "
        >

          <div
            class="
              user-appearance__section-header
            "
          >

            <div>

              <h2
                class="
                  user-appearance__section-title
                "
              >
                Fade
              </h2>

              <p
                class="
                  user-appearance__section-description
                "
              >
                Configure o efeito de
                aparecimento dos elementos.
              </p>

            </div>

          </div>

          <label
            class="
              user-appearance__toggle
            "
          >

            <div
              class="
                user-appearance__toggle-info
              "
            >

              <strong
                class="
                  user-appearance__toggle-title
                "
              >
                Fade
              </strong>

              <span
                class="
                  user-appearance__toggle-description
                "
              >
                Ativa o efeito de aparecimento
                dos elementos.
              </span>

            </div>

            <input
              type="checkbox"
              class="
                user-appearance__checkbox
              "
              data-animation="fade-enabled"
              ${animations.fade.enabled ? 'checked' : ''}
            />

          </label>

          <div
            class="user-form__field"
          >

            <label
              for="appearance-fade-duration"
            >
              Duração
            </label>

            <input
              id="appearance-fade-duration"
              type="number"
              min="0"
              max="5000"
              step="50"
              class="
                user-appearance__select
              "
              data-animation="fade-duration"
              value="${escapeAttribute(
                animations.fade.duration
              )}"
            />

          </div>

          <label
            class="
              user-appearance__toggle
            "
          >

            <div
              class="
                user-appearance__toggle-info
              "
            >

              <strong
                class="
                  user-appearance__toggle-title
                "
              >
                Usar deslocamento
              </strong>

              <span
                class="
                  user-appearance__toggle-description
                "
              >
                Adiciona um pequeno
                movimento durante o fade.
              </span>

            </div>

            <input
              type="checkbox"
              class="
                user-appearance__checkbox
              "
              data-animation="fade-use-translate"
              ${
                animations.fade.useTranslate
                  ? 'checked'
                  : ''
              }
            />

          </label>

          <div
            class="user-form__field"
          >

            <label
              for="appearance-translate-value"
            >
              Deslocamento
            </label>

            <input
              id="appearance-translate-value"
              type="text"
              class="
                user-appearance__select
              "
              data-animation="fade-translate-value"
              value="${escapeAttribute(
                animations.fade.translateValue
              )}"
            />

          </div>

        </section>

        <!-- ====================================== -->
        <!-- ACTIONS -->
        <!-- ====================================== -->

        <div
          class="
            user-appearance__actions
          "
        >

          <button
            type="button"
            class="
              user-button
              user-button--primary
            "
            data-action="save"
          >
            Salvar alterações
          </button>

          <span
            class="
              user-appearance__status
            "
            data-role="status"
            hidden
          ></span>

        </div>

      </section>
    `
  }

  // ==================================================
  // RENDER
  // ==================================================

  function render() {
    const componentKey = getComponentKey()

    if (currentSection === 'appearance-animations') {
      setHtml(root, renderAnimationsEditor())

      bindEvents()

      return
    }

    if (componentKey) {
      setHtml(root, renderComponentEditor(componentKey))

      bindEvents()

      return
    }

    setHtml(
      root,
      `
        <section class="user-panel">

          <div class="user-panel__message">

            Selecione uma seção de
            aparência no menu.

          </div>

        </section>
      `
    )
  }

  // ==================================================
  // STYLE EVENTS
  // ==================================================

  function bindStyleEvents() {
    root
      .querySelectorAll('[data-style-component]')
      .forEach((input) => {
        input.addEventListener('change', () => {
          const component = input.dataset.styleComponent

          if (!currentAppearance[component]) {
            return
          }

          currentAppearance[component].style = input.value
        })
      })
  }

  // ==================================================
  // ANIMATION EVENTS
  // ==================================================

  function bindAnimationEvents() {
    const scrollEnabled = root.querySelector(
      '[data-animation="scroll-enabled"]'
    )

    scrollEnabled?.addEventListener('change', () => {
      currentAppearance.animations.scroll.enabled =
        scrollEnabled.checked
    })

    const scrollMode = root.querySelector(
      '[data-animation="scroll-mode"]'
    )

    scrollMode?.addEventListener('change', () => {
      currentAppearance.animations.scroll.mode =
        scrollMode.value
    })

    const fadeEnabled = root.querySelector(
      '[data-animation="fade-enabled"]'
    )

    fadeEnabled?.addEventListener('change', () => {
      currentAppearance.animations.fade.enabled =
        fadeEnabled.checked
    })

    const fadeDuration = root.querySelector(
      '[data-animation="fade-duration"]'
    )

    fadeDuration?.addEventListener('input', () => {
      const value = Number(fadeDuration.value)

      currentAppearance.animations.fade.duration =
        Number.isFinite(value) ? value : 300
    })

    const fadeUseTranslate = root.querySelector(
      '[data-animation="fade-use-translate"]'
    )

    fadeUseTranslate?.addEventListener('change', () => {
      currentAppearance.animations.fade.useTranslate =
        fadeUseTranslate.checked
    })

    const fadeTranslateValue = root.querySelector(
      '[data-animation="fade-translate-value"]'
    )

    fadeTranslateValue?.addEventListener('input', () => {
      currentAppearance.animations.fade.translateValue =
        fadeTranslateValue.value
    })
  }

  // ==================================================
  // SAVE
  // ==================================================

  async function handleSave() {
    const button = root.querySelector(
      '[data-action="save"]'
    )

    const status = root.querySelector(
      '[data-role="status"]'
    )

    if (button) {
      button.disabled = true
      button.textContent = 'Salvando...'
    }

    if (status) {
      status.hidden = true
      status.textContent = ''
    }

    try {
      const result = await updateAppearance(
        currentAppearance
      )

      currentAppearance = normalizeAppearance(
        result?.appearance ||
          result?.data ||
          result ||
          currentAppearance
      )

      if (status) {
        status.hidden = false

        status.dataset.type = 'success'

        status.textContent =
          'Alterações salvas com sucesso.'
      }

      if (typeof onSaved === 'function') {
        await onSaved(currentAppearance, result)
      }
    } catch (error) {
      if (status) {
        status.hidden = false

        status.dataset.type = 'error'

        status.textContent =
          error?.message ||
          'Não foi possível salvar as alterações.'
      }
    } finally {
      if (button) {
        button.disabled = false

        button.textContent = 'Salvar alterações'
      }
    }
  }

  // ==================================================
  // BIND EVENTS
  // ==================================================

  function bindEvents() {
    bindStyleEvents()

    bindAnimationEvents()

    const saveButton = root.querySelector(
      '[data-action="save"]'
    )

    saveButton?.addEventListener('click', handleSave)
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
  renderDashboardAppearance,
}

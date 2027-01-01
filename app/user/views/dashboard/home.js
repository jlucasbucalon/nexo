// ==================================================
// NEXO USER
// DASHBOARD HOME VIEW
// ==================================================

import { setHtml } from '../../utils/dom.js'
import { escapeHtml } from '../../utils/html.js'
import { updateOverview } from '../../api/overview.js'

// ==================================================
// HELPERS
// ==================================================

function normalizeUsername(value) {
  return String(value || '')
    .trim()
    .replace(/^@+/, '')
}

function getOverviewData({
  overview = null,
  user = null,
  profile = null,
} = {}) {
  const currentOverview = overview || {}
  const currentUser = user || {}

  const currentProfile =
    currentOverview?.profile || profile || {}

  const meta = currentOverview?.meta || {}

  const og = meta?.og || {}

  const twitter = meta?.twitter || {}

  const config = currentOverview?.config || {}

  const animations = currentOverview?.animations || {}

  const scroll = animations?.scroll || {}

  const scrollCustom = scroll?.custom || {}

  const fade = animations?.fade || {}

  const name =
    currentProfile?.name ||
    currentUser?.name ||
    currentUser?.username ||
    ''

  const username = normalizeUsername(
    currentProfile?.username || currentUser?.username || ''
  )

  return {
    name,

    username,

    meta: {
      title: meta?.title || '',

      description: meta?.description || '',

      fiveicon: meta?.fiveicon || '',

      image: meta?.image || '',

      og: {
        type: og?.type || 'website',

        url: og?.url || '',
      },

      twitter: {
        card: twitter?.card || 'summary_large_image',
      },
    },

    config: {
      pageInit: config?.pageInit || '/home',
    },

    animations: {
      scroll: {
        enabled: scroll?.enabled !== false,

        mode: scroll?.mode || 'smooth',

        custom: {
          ease: scrollCustom?.ease ?? 0.4,

          stepMin: scrollCustom?.stepMin ?? 1,

          stepMax: scrollCustom?.stepMax ?? 60,
        },
      },

      fade: {
        enabled: fade?.enabled !== false,

        duration: fade?.duration ?? 300,

        useTranslate: fade?.useTranslate !== false,

        translateValue: fade?.translateValue || '5px',
      },
    },
  }
}

// ==================================================
// RENDER HOME
// ==================================================

export function renderDashboardHome(
  root,
  {
    user = null,
    overview = null,
    profile = null,
    links = [],
    onOverviewChanged = null,
  } = {}
) {
  if (!root) {
    throw new Error(
      'O elemento raiz da aplicação é obrigatório.'
    )
  }

  const currentLinks = Array.isArray(links) ? links : []

  const data = getOverviewData({
    overview,
    user,
    profile,
  })

  // ==================================================
  // HTML
  // ==================================================

  setHtml(
    root,
    `
      <section class="user-dashboard-home">

        <!-- ======================================== -->
        <!-- PAGE HEADER -->
        <!-- ======================================== -->

        <header class="user-dashboard-home__header">

          <div class="user-dashboard-home__header-content">

            <span class="user-dashboard-home__eyebrow">
              Conteúdo
            </span>

            <h1 class="user-dashboard-home__title">
              Visão geral
            </h1>

            <p class="user-dashboard-home__description">
              Gerencie as informações principais do seu Nexo,
              desde sua identidade até a forma como sua página
              aparece para visitantes e mecanismos de busca.
            </p>

          </div>

          ${
            data.username
              ? `
                <a
                  class="user-button user-button--secondary"
                  href="/@${encodeURIComponent(
                    data.username
                  )}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    Ver meu Nexo
                  </span>
                </a>
              `
              : ''
          }

        </header>

        <!-- ======================================== -->
        <!-- FORM -->
        <!-- ======================================== -->

        <form
          class="user-dashboard-home__form"
          data-overview-form
        >

          <!-- ====================================== -->
          <!-- IDENTITY -->
          <!-- ====================================== -->

          <section
            class="user-dashboard-home__section"
            data-section="identity"
          >

            <header
              class="user-dashboard-home__section-header"
            >

              <div>

                <span class="user-dashboard-home__eyebrow">
                  Perfil
                </span>

                <h2
                  class="user-dashboard-home__section-title"
                >
                  Sua identidade
                </h2>

                <p
                  class="user-dashboard-home__section-description"
                >
                  Essas informações identificam você no seu
                  Nexo e determinam o endereço público da sua página.
                </p>

              </div>

            </header>

            <div class="user-dashboard-home__fields">

              <label class="user-field">

                <span class="user-field__label">
                  Nome de exibição
                </span>

                <input
                  type="text"
                  name="name"
                  class="user-input"
                  value="${escapeHtml(data.name)}"
                  maxlength="60"
                  autocomplete="name"
                  placeholder="Ex.: João Lucas Bucalon"
                  required
                />

                <span class="user-field__description">
                  É o nome que será apresentado aos visitantes
                  do seu Nexo.
                </span>

              </label>

              <label class="user-field">

                <span class="user-field__label">
                  Nome de usuário
                </span>

                <div class="user-dashboard-home__username">

                  <span
                    class="user-dashboard-home__username-prefix"
                    aria-hidden="true"
                  >
                    @
                  </span>

                  <input
                    type="text"
                    name="username"
                    class="user-input"
                    value="${escapeHtml(data.username)}"
                    minlength="3"
                    maxlength="30"
                    pattern="[a-zA-Z0-9_-]+"
                    autocomplete="username"
                    placeholder="seunome"
                    required
                  />

                </div>

                <span class="user-field__description">
                  Faz parte do endereço público do seu Nexo.
                  Exemplo: nexo.com/@seunome.
                </span>

              </label>

            </div>

          </section>

          <!-- ====================================== -->
          <!-- METADATA -->
          <!-- ====================================== -->

          <section
            class="user-dashboard-home__section"
            data-section="metadata"
          >

            <header
              class="user-dashboard-home__section-header"
            >

              <div>

                <span class="user-dashboard-home__eyebrow">
                  Página
                </span>

                <h2
                  class="user-dashboard-home__section-title"
                >
                  Informações da página
                </h2>

                <p
                  class="user-dashboard-home__section-description"
                >
                  Defina como sua página será identificada
                  pelo navegador, mecanismos de busca e serviços
                  que exibem informações sobre o seu Nexo.
                </p>

              </div>

            </header>

            <div class="user-dashboard-home__fields">

              <label class="user-field">

                <span class="user-field__label">
                  Título da página
                </span>

                <input
                  type="text"
                  name="meta.title"
                  class="user-input"
                  value="${escapeHtml(data.meta.title)}"
                  maxlength="160"
                  placeholder="Ex.: João Lucas Bucalon"
                />

                <span class="user-field__description">
                  É o título que pode aparecer na aba do navegador
                  e nos resultados de busca.
                </span>

              </label>

              <label class="user-field">

                <span class="user-field__label">
                  Descrição
                </span>

                <textarea
                  name="meta.description"
                  class="user-input"
                  rows="4"
                  maxlength="500"
                  placeholder="Escreva uma breve descrição sobre você ou seu Nexo."
                >${escapeHtml(
                  data.meta.description
                )}</textarea>

                <span class="user-field__description">
                  Resumo da sua página. Pode ser utilizado por
                  mecanismos de busca e serviços de compartilhamento.
                </span>

              </label>

              <label class="user-field">

                <span class="user-field__label">
                  Favicon
                </span>

                <input
                  type="text"
                  name="meta.fiveicon"
                  class="user-input"
                  value="${escapeHtml(data.meta.fiveicon)}"
                  placeholder="./constant/icons/icon.svg"
                />

                <span class="user-field__description">
                  Pequeno ícone exibido na aba do navegador.
                  Informe o caminho do arquivo dentro do seu Nexo.
                </span>

              </label>

              <label class="user-field">

                <span class="user-field__label">
                  Imagem de compartilhamento
                </span>

                <input
                  type="text"
                  name="meta.image"
                  class="user-input"
                  value="${escapeHtml(data.meta.image)}"
                  placeholder="./constant/images/image.jpg"
                />

                <span class="user-field__description">
                  Imagem utilizada quando seu Nexo é compartilhado
                  em serviços que suportam prévias de conteúdo.
                </span>

              </label>

            </div>

          </section>

          <!-- ====================================== -->
          <!-- OPEN GRAPH -->
          <!-- ====================================== -->

          <section
            class="user-dashboard-home__section"
            data-section="open-graph"
          >

            <header
              class="user-dashboard-home__section-header"
            >

              <div>

                <span class="user-dashboard-home__eyebrow">
                  Compartilhamento
                </span>

                <h2
                  class="user-dashboard-home__section-title"
                >
                  Open Graph
                </h2>

                <p
                  class="user-dashboard-home__section-description"
                >
                  Define como sua página pode ser apresentada
                  quando alguém compartilha seu Nexo em serviços
                  compatíveis com Open Graph.
                </p>

              </div>

            </header>

            <div class="user-dashboard-home__fields">

              <label class="user-field">

                <span class="user-field__label">
                  Tipo de conteúdo
                </span>

                <select
                  name="meta.og.type"
                  class="user-input"
                >

                  <option
                    value="website"
                    ${
                      data.meta.og.type === 'website'
                        ? 'selected'
                        : ''
                    }
                  >
                    Site
                  </option>

                  <option
                    value="profile"
                    ${
                      data.meta.og.type === 'profile'
                        ? 'selected'
                        : ''
                    }
                  >
                    Perfil
                  </option>

                  <option
                    value="article"
                    ${
                      data.meta.og.type === 'article'
                        ? 'selected'
                        : ''
                    }
                  >
                    Artigo
                  </option>

                </select>

                <span class="user-field__description">
                  Indica aos serviços de compartilhamento
                  qual é o tipo de conteúdo da página.
                </span>

              </label>

              <label class="user-field">

                <span class="user-field__label">
                  URL pública
                </span>

                <input
                  type="url"
                  name="meta.og.url"
                  class="user-input"
                  value="${escapeHtml(data.meta.og.url)}"
                  placeholder="https://..."
                />

                <span class="user-field__description">
                  Endereço completo da página que será associado
                  ao conteúdo compartilhado.
                </span>

              </label>

            </div>

          </section>

          <!-- ====================================== -->
          <!-- TWITTER CARD -->
          <!-- ====================================== -->

          <section
            class="user-dashboard-home__section"
            data-section="twitter"
          >

            <header
              class="user-dashboard-home__section-header"
            >

              <div>

                <span class="user-dashboard-home__eyebrow">
                  Compartilhamento
                </span>

                <h2
                  class="user-dashboard-home__section-title"
                >
                  Cartão social
                </h2>

                <p
                  class="user-dashboard-home__section-description"
                >
                  Define o formato da prévia utilizada por
                  plataformas compatíveis com Twitter Cards.
                </p>

              </div>

            </header>

            <div class="user-dashboard-home__fields">

              <label class="user-field">

                <span class="user-field__label">
                  Formato do cartão
                </span>

                <select
                  name="meta.twitter.card"
                  class="user-input"
                >

                  <option
                    value="summary_large_image"
                    ${
                      data.meta.twitter.card ===
                      'summary_large_image'
                        ? 'selected'
                        : ''
                    }
                  >
                    Imagem grande
                  </option>

                  <option
                    value="summary"
                    ${
                      data.meta.twitter.card === 'summary'
                        ? 'selected'
                        : ''
                    }
                  >
                    Resumo
                  </option>

                </select>

                <span class="user-field__description">
                  Escolha como a prévia do seu Nexo deverá
                  aparecer quando compartilhada em plataformas
                  compatíveis.
                </span>

              </label>

            </div>

          </section>

          <!-- ====================================== -->
          <!-- NAVIGATION -->
          <!-- ====================================== -->

          <section
            class="user-dashboard-home__section"
            data-section="navigation"
          >

            <header
              class="user-dashboard-home__section-header"
            >

              <div>

                <span class="user-dashboard-home__eyebrow">
                  Navegação
                </span>

                <h2
                  class="user-dashboard-home__section-title"
                >
                  Página inicial
                </h2>

                <p
                  class="user-dashboard-home__section-description"
                >
                  Escolha qual página do seu Nexo será aberta
                  primeiro quando alguém acessar seu endereço público.
                </p>

              </div>

            </header>

            <div class="user-dashboard-home__fields">

              <label class="user-field">

                <span class="user-field__label">
                  Rota inicial
                </span>

                <input
                  type="text"
                  name="pageInit"
                  class="user-input"
                  value="${escapeHtml(
                    data.config.pageInit
                  )}"
                  placeholder="/home"
                />

                <span class="user-field__description">
                  Informe o caminho da página que deverá ser
                  carregada inicialmente. Exemplo: /home.
                </span>

              </label>

            </div>

          </section>

          <!-- ====================================== -->
          <!-- ANIMATIONS -->
          <!-- ====================================== -->

          <section
            class="user-dashboard-home__section"
            data-section="animations"
          >

            <header
              class="user-dashboard-home__section-header"
            >

              <div>

                <span class="user-dashboard-home__eyebrow">
                  Experiência
                </span>

                <h2
                  class="user-dashboard-home__section-title"
                >
                  Animações
                </h2>

                <p
                  class="user-dashboard-home__section-description"
                >
                  Controle os movimentos e transições utilizados
                  durante a navegação pelo seu Nexo.
                </p>

              </div>

            </header>

            <!-- ==================================== -->
            <!-- SCROLL -->
            <!-- ==================================== -->

            <div
              class="user-dashboard-home__subsection"
            >

              <div
                class="user-dashboard-home__subsection-header"
              >

                <div>

                  <h3
                    class="user-dashboard-home__subsection-title"
                  >
                    Rolagem suave
                  </h3>

                  <p
                    class="user-dashboard-home__subsection-description"
                  >
                    Controla como a página se movimenta quando
                    o visitante utiliza a rolagem.
                  </p>

                </div>

              </div>

              <div class="user-dashboard-home__fields">

                <label
                  class="user-field user-field--checkbox"
                >

                  <input
                    type="checkbox"
                    name="animations.scroll.enabled"
                    ${
                      data.animations.scroll.enabled
                        ? 'checked'
                        : ''
                    }
                  />

                  <span
                    class="user-field__checkbox-label"
                  >
                    Ativar rolagem suave
                  </span>

                </label>

                <label class="user-field">

                  <span class="user-field__label">
                    Comportamento
                  </span>

                  <select
                    name="animations.scroll.mode"
                    class="user-input"
                  >

                    <option
                      value="smooth"
                      ${
                        data.animations.scroll.mode ===
                        'smooth'
                          ? 'selected'
                          : ''
                      }
                    >
                      Suave
                    </option>

                    <option
                      value="native"
                      ${
                        data.animations.scroll.mode ===
                        'native'
                          ? 'selected'
                          : ''
                      }
                    >
                      Padrão do navegador
                    </option>

                  </select>

                  <span class="user-field__description">
                    A opção suave cria uma transição gradual
                    durante a rolagem. A opção padrão utiliza
                    o comportamento nativo do navegador.
                  </span>

                </label>

                <label class="user-field">

                  <span class="user-field__label">
                    Intensidade da suavização
                  </span>

                  <input
                    type="number"
                    name="animations.scroll.custom.ease"
                    class="user-input"
                    value="${escapeHtml(
                      data.animations.scroll.custom.ease
                    )}"
                    min="0"
                    max="1"
                    step="0.01"
                  />

                  <span class="user-field__description">
                    Define o quanto a rolagem desacelera e acelera
                    durante o movimento. O valor deve estar entre
                    0 e 1.
                  </span>

                </label>

                <label class="user-field">

                  <span class="user-field__label">
                    Velocidade mínima
                  </span>

                  <input
                    type="number"
                    name="animations.scroll.custom.stepMin"
                    class="user-input"
                    value="${escapeHtml(
                      data.animations.scroll.custom.stepMin
                    )}"
                    min="0"
                    step="1"
                  />

                  <span class="user-field__description">
                    Define o menor passo utilizado durante a
                    movimentação da rolagem.
                  </span>

                </label>

                <label class="user-field">

                  <span class="user-field__label">
                    Velocidade máxima
                  </span>

                  <input
                    type="number"
                    name="animations.scroll.custom.stepMax"
                    class="user-input"
                    value="${escapeHtml(
                      data.animations.scroll.custom.stepMax
                    )}"
                    min="0"
                    step="1"
                  />

                  <span class="user-field__description">
                    Define o maior passo utilizado durante a
                    movimentação da rolagem.
                  </span>

                </label>

              </div>

            </div>

            <!-- ==================================== -->
            <!-- FADE -->
            <!-- ==================================== -->

            <div
              class="user-dashboard-home__subsection"
            >

              <div
                class="user-dashboard-home__subsection-header"
              >

                <div>

                  <h3
                    class="user-dashboard-home__subsection-title"
                  >
                    Transição entre páginas
                  </h3>

                  <p
                    class="user-dashboard-home__subsection-description"
                  >
                    Controla o efeito visual utilizado quando
                    o visitante muda de uma página para outra.
                  </p>

                </div>

              </div>

              <div class="user-dashboard-home__fields">

                <label
                  class="user-field user-field--checkbox"
                >

                  <input
                    type="checkbox"
                    name="animations.fade.enabled"
                    ${
                      data.animations.fade.enabled
                        ? 'checked'
                        : ''
                    }
                  />

                  <span
                    class="user-field__checkbox-label"
                  >
                    Ativar transição
                  </span>

                </label>

                <label class="user-field">

                  <span class="user-field__label">
                    Duração
                  </span>

                  <input
                    type="number"
                    name="animations.fade.duration"
                    class="user-input"
                    value="${escapeHtml(
                      data.animations.fade.duration
                    )}"
                    min="0"
                    step="1"
                  />

                  <span class="user-field__description">
                    Define quanto tempo a transição leva para
                    acontecer. O valor é informado em milissegundos.
                    Exemplo: 300 = 0,3 segundo.
                  </span>

                </label>

                <label
                  class="user-field user-field--checkbox"
                >

                  <input
                    type="checkbox"
                    name="animations.fade.useTranslate"
                    ${
                      data.animations.fade.useTranslate
                        ? 'checked'
                        : ''
                    }
                  />

                  <span
                    class="user-field__checkbox-label"
                  >
                    Aplicar deslocamento durante a transição
                  </span>

                </label>

                <label class="user-field">

                  <span class="user-field__label">
                    Distância do deslocamento
                  </span>

                  <input
                    type="text"
                    name="animations.fade.translateValue"
                    class="user-input"
                    value="${escapeHtml(
                      data.animations.fade.translateValue
                    )}"
                    placeholder="5px"
                  />

                  <span class="user-field__description">
                    Define quanto o conteúdo se deslocará durante
                    a transição. Exemplos: 5px, 10px ou 1rem.
                  </span>

                </label>

              </div>

            </div>

          </section>

          <!-- ====================================== -->
          <!-- ACTIONS -->
          <!-- ====================================== -->

          <footer
            class="user-dashboard-home__actions"
          >

            <div
              class="user-dashboard-home__actions-info"
            >

              <span
                class="user-dashboard-home__status"
                data-overview-status
                aria-live="polite"
              ></span>

            </div>

            <button
              type="submit"
              class="user-button user-button--primary"
              data-overview-submit
            >
              Salvar alterações
            </button>

          </footer>

        </form>

      </section>
    `
  )

  // ==================================================
  // FORM
  // ==================================================

  const form = root.querySelector('[data-overview-form]')

  if (!form) {
    return root
  }

  const submitButton = form.querySelector(
    '[data-overview-submit]'
  )

  const status = form.querySelector(
    '[data-overview-status]'
  )

  // ==================================================
  // SUBMIT
  // ==================================================

  form.addEventListener('submit', async (event) => {
    event.preventDefault()

    if (submitButton?.disabled) {
      return
    }

    if (!form.reportValidity()) {
      return
    }

    const formData = new FormData(form)

    const name = String(formData.get('name') || '').trim()

    const username = normalizeUsername(
      formData.get('username')
    )

    // ----------------------------------------------
    // META
    // ----------------------------------------------

    const meta = {
      title: String(
        formData.get('meta.title') || ''
      ).trim(),

      description: String(
        formData.get('meta.description') || ''
      ).trim(),

      fiveicon: String(
        formData.get('meta.fiveicon') || ''
      ).trim(),

      image: String(
        formData.get('meta.image') || ''
      ).trim(),

      og: {
        type: String(
          formData.get('meta.og.type') || 'website'
        ).trim(),

        url: String(
          formData.get('meta.og.url') || ''
        ).trim(),
      },

      twitter: {
        card: String(
          formData.get('meta.twitter.card') ||
            'summary_large_image'
        ).trim(),
      },
    }

    // ----------------------------------------------
    // CONFIG
    // ----------------------------------------------

    const pageInit = String(
      formData.get('pageInit') || '/home'
    ).trim()

    // ----------------------------------------------
    // ANIMATIONS
    // ----------------------------------------------

    const animations = {
      scroll: {
        enabled:
          form.querySelector(
            '[name="animations.scroll.enabled"]'
          )?.checked === true,

        mode: String(
          formData.get('animations.scroll.mode') || 'smooth'
        ).trim(),

        custom: {
          ease: Number(
            formData.get('animations.scroll.custom.ease')
          ),

          stepMin: Number(
            formData.get('animations.scroll.custom.stepMin')
          ),

          stepMax: Number(
            formData.get('animations.scroll.custom.stepMax')
          ),
        },
      },

      fade: {
        enabled:
          form.querySelector(
            '[name="animations.fade.enabled"]'
          )?.checked === true,

        duration: Number(
          formData.get('animations.fade.duration')
        ),

        useTranslate:
          form.querySelector(
            '[name="animations.fade.useTranslate"]'
          )?.checked === true,

        translateValue: String(
          formData.get('animations.fade.translateValue') ||
            '5px'
        ).trim(),
      },
    }

    // ==================================================
    // VALIDATION
    // ==================================================

    if (!name) {
      if (status) {
        status.textContent = 'Informe o nome de exibição.'
      }

      return
    }

    if (username.length < 3 || username.length > 30) {
      if (status) {
        status.textContent =
          'O nome de usuário deve ter entre 3 e 30 caracteres.'
      }

      return
    }

    if (!/^[a-zA-Z0-9_-]+$/.test(username)) {
      if (status) {
        status.textContent =
          'O nome de usuário pode conter apenas letras, números, _ e -.'
      }

      return
    }

    if (!Number.isFinite(animations.scroll.custom.ease)) {
      animations.scroll.custom.ease = 0.4
    }

    if (
      !Number.isFinite(animations.scroll.custom.stepMin)
    ) {
      animations.scroll.custom.stepMin = 1
    }

    if (
      !Number.isFinite(animations.scroll.custom.stepMax)
    ) {
      animations.scroll.custom.stepMax = 60
    }

    if (!Number.isFinite(animations.fade.duration)) {
      animations.fade.duration = 300
    }

    // ==================================================
    // UI STATE
    // ==================================================

    if (submitButton) {
      submitButton.disabled = true
    }

    if (status) {
      status.textContent = 'Salvando alterações...'
    }

    try {
      const result = await updateOverview({
        name,
        username,
        meta,
        pageInit,
        animations,
      })

      const updatedOverview =
        result?.overview || result?.data || result

      // ----------------------------------------------
      // UPDATE LOCAL VIEW
      // ----------------------------------------------

      if (typeof onOverviewChanged === 'function') {
        await onOverviewChanged(updatedOverview)
      }

      if (status) {
        status.textContent = 'Alterações salvas.'
      }
    } catch (error) {
      if (status) {
        status.textContent =
          error?.message ||
          'Não foi possível salvar as alterações.'
      }
    } finally {
      if (submitButton) {
        submitButton.disabled = false
      }
    }
  })

  return root
}

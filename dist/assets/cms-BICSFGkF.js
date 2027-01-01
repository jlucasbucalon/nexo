import"./modulepreload-polyfill-P2Xu9kJm.js";var e={profiles:[],selectedProfile:null},t=document.querySelectorAll(`.cms-navigation__item`),n=document.querySelector(`#cms-view-title`),r=document.querySelector(`#cms-view-content`),i={dashboard:{title:`Dashboard`,render:s},profiles:{title:`Perfis`,render:c},config:{title:`Configuração`,render:u},pages:{title:`Páginas`,render:u},models:{title:`Modelos`,render:u},images:{title:`Imagens`,render:u},icons:{title:`Ícones`,render:u},media:{title:`Mídias`,render:u}};async function a(){let e=await fetch(`/api/cms/clients`),t;try{t=await e.json()}catch{throw Error(`A resposta da API é inválida.`)}if(!e.ok||!t?.success)throw Error(t?.error||`Não foi possível carregar os perfis.`);return Array.isArray(t.clients)?t.clients:[]}async function o(){try{return e.profiles=await a(),e.profiles}catch(t){throw console.error(`[NEXO CMS] Erro ao carregar perfis:`,t),e.profiles=[],t}}async function s(){r.innerHTML=`

    <div class="cms-empty">

      <div>

        <strong>
          Nexo CMS
        </strong>

        <p>
          Carregando informações...
        </p>

      </div>

    </div>

  `;try{await o();let t=e.profiles.length;r.innerHTML=`

      <div class="cms-dashboard">

        <div class="cms-dashboard__welcome">

          <div>

            <span
              class="cms-dashboard__eyebrow"
            >
              Nexo CMS
            </span>

            <h2>
              Visão geral
            </h2>

            <p>
              Gerencie os perfis e os conteúdos do Nexo.
            </p>

          </div>

        </div>

        <div class="cms-dashboard__grid">

          <button
            type="button"
            class="cms-card"
            data-dashboard-view="profiles"
          >

            <span
              class="cms-card__label"
            >
              Perfis
            </span>

            <strong
              class="cms-card__value"
            >
              ${t}
            </strong>

            <span
              class="cms-card__description"
            >
              ${t===1?`perfil cadastrado`:`perfis cadastrados`}
            </span>

          </button>

        </div>

      </div>

    `,d()}catch(e){r.innerHTML=`

      <div class="cms-empty">

        <div>

          <strong>
            Não foi possível carregar o Dashboard.
          </strong>

          <p>
            ${_(e.message)}
          </p>

          <button
            type="button"
            class="cms-button"
            data-action="retry-dashboard"
          >
            Tentar novamente
          </button>

        </div>

      </div>

    `,r.querySelector(`[data-action="retry-dashboard"]`)?.addEventListener(`click`,()=>{h(`dashboard`)})}}async function c(){r.innerHTML=`

    <div class="cms-empty">

      <div>

        <strong>
          Perfis
        </strong>

        <p>
          Carregando perfis...
        </p>

      </div>

    </div>

  `;try{if(await o(),!e.profiles.length){r.innerHTML=`

        <div class="cms-empty">

          <div>

            <strong>
              Nenhum perfil encontrado.
            </strong>

            <p>
              Crie o primeiro perfil para começar.
            </p>

          </div>

        </div>

      `;return}r.innerHTML=`

      <div class="cms-profiles">

        <div
          class="cms-profiles__header"
        >

          <div>

            <span
              class="cms-dashboard__eyebrow"
            >
              Perfis
            </span>

            <h2>
              Perfis cadastrados
            </h2>

          </div>

          <span
            class="cms-profiles__count"
          >
            ${e.profiles.length}
          </span>

        </div>

        <div
          class="cms-profiles__grid"
        >

          ${e.profiles.map(e=>l(e)).join(``)}

        </div>

      </div>

    `,f()}catch(e){r.innerHTML=`

      <div class="cms-empty">

        <div>

          <strong>
            Não foi possível carregar os perfis.
          </strong>

          <p>
            ${_(e.message)}
          </p>

          <button
            type="button"
            class="cms-button"
            data-action="retry-profiles"
          >
            Tentar novamente
          </button>

        </div>

      </div>

    `,r.querySelector(`[data-action="retry-profiles"]`)?.addEventListener(`click`,()=>{h(`profiles`)})}}function l(e){let t=String(e?.username||``),n=String(e?.name||`@${t}`),r=String(e?.path||`/${n}`);return`

    <button
      type="button"
      class="cms-profile-card"
      data-profile="${v(t)}"
    >

      <span
        class="cms-profile-card__name"
      >
        ${_(n)}
      </span>

      <span
        class="cms-profile-card__username"
      >
        @${_(t)}
      </span>

      <span
        class="cms-profile-card__path"
      >
        ${_(r)}
      </span>

    </button>

  `}function u(e){r.innerHTML=`

    <div class="cms-empty">

      <div>

        <strong>
          ${_(e.title)}
        </strong>

        <p>
          Esta seção será carregada em breve.
        </p>

      </div>

    </div>

  `}function d(){r.querySelectorAll(`[data-dashboard-view]`).forEach(e=>{e.addEventListener(`click`,()=>{h(e.dataset.dashboardView)})})}function f(){r.querySelectorAll(`[data-profile]`).forEach(e=>{e.addEventListener(`click`,()=>{p(e.dataset.profile)})})}function p(t){let n=e.profiles.find(e=>String(e?.username)===String(t));n&&(e.selectedProfile=n,console.log(`[NEXO CMS] Perfil selecionado:`,n))}function m(e){t.forEach(t=>{let n=t.dataset.view===e;t.classList.toggle(`is-active`,n)})}function h(e){let t=i[e];t&&(n.textContent=t.title,m(e),t.render(t))}function g(){t.forEach(e=>{e.addEventListener(`click`,()=>{h(e.dataset.view)})})}function _(e){return String(e).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`)}function v(e){return _(e)}function y(){g(),h(`dashboard`)}y();
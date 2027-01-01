import"./modulepreload-polyfill-P2Xu9kJm.js";import{n as e,t}from"./preload-helper-DTk1hJK9.js";var n=e({logoutUser:()=>s});async function r(e,t={}){let n=await fetch(e,{credentials:`same-origin`,...t,headers:{"Content-Type":`application/json`,...t.headers||{}}}),r=null;try{r=await n.json()}catch{r=null}if(!n.ok){let e=r?.error||r?.message||`Não foi possível concluir a solicitação.`;throw Error(e)}return r}async function i(){return r(`/api/auth/me`,{method:`GET`})}async function a({username:e,name:t,description:n,email:i,password:a}){return r(`/api/auth/register`,{method:`POST`,body:JSON.stringify({username:e,name:t,description:n,email:i,password:a})})}async function o({email:e,password:t}){return r(`/api/auth/login`,{method:`POST`,body:JSON.stringify({email:e,password:t})})}async function s(){return r(`/api/auth/logout`,{method:`POST`})}async function c(e,t={}){let n=await fetch(e,{credentials:`same-origin`,...t,headers:{"Content-Type":`application/json`,...t.headers||{}}}),r=null;try{r=await n.json()}catch{r=null}if(!n.ok){let e=r?.error||r?.message||`Não foi possível concluir a solicitação.`;throw Error(e)}return r}async function l(){return c(`/api/user/profile`,{method:`GET`})}async function u(e,t={}){let n=await fetch(e,{credentials:`same-origin`,...t,headers:{"Content-Type":`application/json`,...t.headers||{}}}),r=null;try{r=await n.json()}catch{r=null}if(!n.ok){let e=r?.error||r?.message||`Não foi possível concluir a solicitação.`;throw Error(e)}return r}async function d(){return u(`/api/user/overview`,{method:`GET`})}async function f({name:e,username:t,meta:n,pageInit:r,animations:i}={}){return u(`/api/user/overview`,{method:`PUT`,body:JSON.stringify({name:e,username:t,meta:n,pageInit:r,animations:i})})}async function p(e,t={}){let n=await fetch(e,{credentials:`same-origin`,...t,headers:{"Content-Type":`application/json`,...t.headers||{}}}),r=null;try{r=await n.json()}catch{r=null}if(!n.ok){let e=r?.error||r?.message||`Não foi possível concluir a solicitação.`;throw Error(e)}return r}async function ee(){return p(`/api/user/links`,{method:`GET`})}async function te({title:e,url:t,icon:n,enabled:r}){return p(`/api/user/links`,{method:`POST`,body:JSON.stringify({title:e,url:t,icon:n,enabled:r})})}async function ne(e,{title:t,url:n,icon:r,enabled:i}){if(typeof e!=`string`||!e.trim())throw Error(`O ID do link é obrigatório.`);return p(`/api/user/links/${encodeURIComponent(e)}`,{method:`PUT`,body:JSON.stringify({title:t,url:n,icon:r,enabled:i})})}async function m(e){if(typeof e!=`string`||!e.trim())throw Error(`O ID do link é obrigatório.`);return p(`/api/user/links/${encodeURIComponent(e)}`,{method:`DELETE`})}async function h(e,t={}){let n=await fetch(e,{credentials:`same-origin`,...t,headers:{"Content-Type":`application/json`,...t.headers||{}}}),r=null;try{r=await n.json()}catch{r=null}if(!n.ok){let e=r?.error||r?.message||`Não foi possível concluir a solicitação.`;throw Error(e)}return r}async function re(){return h(`/api/user/appearance`,{method:`GET`})}async function ie(e){if(!e||typeof e!=`object`||Array.isArray(e))throw Error(`A configuração de aparência deve ser um objeto.`);return h(`/api/user/appearance`,{method:`PUT`,body:JSON.stringify(e)})}function g(e){return e==null?``:String(e).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#039;`)}function _(e,t){if(!e)throw Error(`O elemento é obrigatório.`);return e.innerHTML=t??``,e}function ae(e,{onRegister:t,onLogin:n}={}){if(!e)throw Error(`O elemento raiz da aplicação é obrigatório.`);_(e,`
      <main class="user-welcome">

        <section class="user-welcome__content">

          <div class="user-welcome__brand">
            <span class="user-welcome__brand-mark">
              N
            </span>

            <span class="user-welcome__brand-name">
              Nexo
            </span>
          </div>

          <div class="user-welcome__hero">

            <span class="user-welcome__eyebrow">
              Seu espaço na web
            </span>

            <h1 class="user-welcome__title">
              Crie seu Nexo.
            </h1>

            <p class="user-welcome__description">
              Crie seu perfil, organize seus links
              e tenha sua própria página no Nexo.
            </p>

          </div>

          <div class="user-welcome__actions">

            <button
              type="button"
              class="user-button user-button--primary"
              data-action="register"
            >
              Criar meu Nexo
            </button>

            <button
              type="button"
              class="user-button user-button--secondary"
              data-action="login"
            >
              Entrar
            </button>

          </div>

        </section>

      </main>
    `);let r=e.querySelector(`[data-action="register"]`),i=e.querySelector(`[data-action="login"]`);return r?.addEventListener(`click`,()=>{typeof t==`function`&&t()}),i?.addEventListener(`click`,()=>{typeof n==`function`&&n()}),e}function oe(e,{onBack:t,onSuccess:n}={}){if(!e)throw Error(`O elemento raiz da aplicação é obrigatório.`);_(e,`
      <main class="user-register">

        <section class="user-register__content">

          <div class="user-register__header">

            <button
              type="button"
              class="user-back"
              data-action="back"
            >
              ← Voltar
            </button>

            <div class="user-register__brand">
              Nexo
            </div>

          </div>

          <div class="user-register__intro">

            <span class="user-register__eyebrow">
              Comece agora
            </span>

            <h1 class="user-register__title">
              Crie seu Nexo
            </h1>

            <p class="user-register__description">
              Crie seu perfil e comece a construir
              sua página.
            </p>

          </div>

          <form
            class="user-form"
            id="register-form"
          >

            <div
              class="user-form__message"
              data-role="message"
              hidden
            ></div>

            <div class="user-form__field">

              <label
                for="register-username"
              >
                Nome de usuário
              </label>

              <input
                id="register-username"
                name="username"
                type="text"
                autocomplete="username"
                placeholder="seunome"
                minlength="3"
                maxlength="30"
                required
              />

              <small>
                Use letras, números, "_" ou "-".
              </small>

            </div>

            <div class="user-form__field">

              <label
                for="register-name"
              >
                Nome
              </label>

              <input
                id="register-name"
                name="name"
                type="text"
                autocomplete="name"
                placeholder="Seu nome"
                maxlength="60"
                required
              />

            </div>

            <div class="user-form__field">

              <label
                for="register-description"
              >
                Descrição
              </label>

              <textarea
                id="register-description"
                name="description"
                rows="3"
                maxlength="160"
                placeholder="Uma breve descrição sobre você."
              ></textarea>

            </div>

            <div class="user-form__field">

              <label
                for="register-email"
              >
                E-mail
              </label>

              <input
                id="register-email"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="voce@email.com"
                required
              />

            </div>

            <div class="user-form__field">

              <label
                for="register-password"
              >
                Senha
              </label>

              <input
                id="register-password"
                name="password"
                type="password"
                autocomplete="new-password"
                placeholder="Crie uma senha"
                required
              />

            </div>

            <button
              type="submit"
              class="user-button user-button--primary user-button--full"
              data-action="submit"
            >
              Criar meu Nexo
            </button>

          </form>

          <div class="user-register__footer">

            <span>
              Já possui uma conta?
            </span>

            <button
              type="button"
              class="user-link-button"
              data-action="login"
            >
              Entrar
            </button>

          </div>

        </section>

      </main>
    `);let r=e.querySelector(`#register-form`),i=e.querySelector(`[data-role="message"]`),o=e.querySelector(`[data-action="submit"]`),s=e.querySelector(`[data-action="back"]`),c=e.querySelector(`[data-action="login"]`);function l(e,t=`error`){i&&(i.textContent=e||``,i.dataset.type=t,i.hidden=!e)}function u(e){o&&(o.disabled=e,o.textContent=e?`Criando...`:`Criar meu Nexo`)}return r?.addEventListener(`submit`,async e=>{e.preventDefault(),l(``);let t=new FormData(r),i=String(t.get(`username`)||``).trim(),o=String(t.get(`name`)||``).trim(),s=String(t.get(`description`)||``).trim(),c=String(t.get(`email`)||``).trim(),d=String(t.get(`password`)||``);if(!i)l(`Informe um nome de usuário.`);else if(!o)l(`Informe seu nome.`);else if(!c)l(`Informe seu e-mail.`);else if(!d)l(`Informe uma senha.`);else{u(!0);try{let e=await a({username:i,name:o,description:s,email:c,password:d});l(`Seu Nexo foi criado com sucesso.`,`success`),typeof n==`function`&&await n(e)}catch(e){l(e?.message||`Não foi possível criar seu Nexo.`)}finally{u(!1)}}}),s?.addEventListener(`click`,()=>{typeof t==`function`&&t()}),c?.addEventListener(`click`,()=>{typeof t==`function`&&t()}),e}function se(e,{onBack:t,onSuccess:n}={}){if(!e)throw Error(`O elemento raiz da aplicação é obrigatório.`);_(e,`
      <main class="user-login">

        <section class="user-login__content">

          <div class="user-login__header">

            <button
              type="button"
              class="user-back"
              data-action="back"
            >
              ← Voltar
            </button>

            <div class="user-login__brand">
              Nexo
            </div>

          </div>

          <div class="user-login__intro">

            <span class="user-login__eyebrow">
              Bem-vindo de volta
            </span>

            <h1 class="user-login__title">
              Entrar no Nexo
            </h1>

            <p class="user-login__description">
              Acesse seu painel para administrar
              seu perfil e seus links.
            </p>

          </div>

          <form
            class="user-form"
            id="login-form"
          >

            <div
              class="user-form__message"
              data-role="message"
              hidden
            ></div>

            <div class="user-form__field">

              <label
                for="login-email"
              >
                E-mail
              </label>

              <input
                id="login-email"
                name="email"
                type="email"
                autocomplete="email"
                placeholder="voce@email.com"
                required
              />

            </div>

            <div class="user-form__field">

              <label
                for="login-password"
              >
                Senha
              </label>

              <input
                id="login-password"
                name="password"
                type="password"
                autocomplete="current-password"
                placeholder="Sua senha"
                required
              />

            </div>

            <button
              type="submit"
              class="user-button user-button--primary user-button--full"
              data-action="submit"
            >
              Entrar
            </button>

          </form>

          <div class="user-login__footer">

            <span>
              Ainda não possui uma conta?
            </span>

            <button
              type="button"
              class="user-link-button"
              data-action="register"
            >
              Criar meu Nexo
            </button>

          </div>

        </section>

      </main>
    `);let r=e.querySelector(`#login-form`),i=e.querySelector(`[data-role="message"]`),a=e.querySelector(`[data-action="submit"]`),s=e.querySelector(`[data-action="back"]`),c=e.querySelector(`[data-action="register"]`);function l(e,t=`error`){i&&(i.textContent=e||``,i.dataset.type=t,i.hidden=!e)}function u(e){a&&(a.disabled=e,a.textContent=e?`Entrando...`:`Entrar`)}return r?.addEventListener(`submit`,async e=>{e.preventDefault(),l(``);let t=new FormData(r),i=String(t.get(`email`)||``).trim(),a=String(t.get(`password`)||``);if(!i)l(`Informe seu e-mail.`);else if(!a)l(`Informe sua senha.`);else{u(!0);try{let e=await o({email:i,password:a});l(`Login realizado com sucesso.`,`success`),typeof n==`function`&&await n(e)}catch(e){l(e?.message||`Não foi possível realizar o login.`)}finally{u(!1)}}}),s?.addEventListener(`click`,()=>{typeof t==`function`&&t()}),c?.addEventListener(`click`,()=>{typeof t==`function`&&t()}),e}var ce={user:null,authenticated:!1,screen:`welcome`,dashboardSection:`home`,overview:null,profile:null,links:[],appearance:null,loading:!1,error:null,message:null},v=structuredClone(ce);function le(){return v}function ue(){return v=structuredClone(ce),v}function de(e){return v={...v,loading:!!e},v}function fe(e){let t=null;return typeof e==`string`?t=e:e&&typeof e.message==`string`&&(t=e.message),v={...v,error:t},v}function y(){return v={...v,error:null},v}function b(e){return v={...v,message:typeof e==`string`?e:null},v}function pe(e){if(typeof e!=`string`||!e.trim())throw Error(`A tela deve ser informada.`);return v={...v,screen:e.trim()},v}function me(e){if(typeof e!=`string`||!e.trim())throw Error(`A seção do dashboard deve ser informada.`);return v={...v,dashboardSection:e.trim()},v}function x(e){return v={...v,user:e||null,authenticated:!!e},v}function he(e){return v={...v,overview:e||null},v}function ge(e){return v={...v,profile:e||null},v}function _e(e){return v={...v,links:Array.isArray(e)?e:[]},v}function ve(e){return v={...v,appearance:e||null},v}function ye(e){return String(e||``).trim().replace(/^@+/,``)}function be({overview:e=null,user:t=null,profile:n=null}={}){let r=e||{},i=t||{},a=r?.profile||n||{},o=r?.meta||{},s=o?.og||{},c=o?.twitter||{},l=r?.config||{},u=r?.animations||{},d=u?.scroll||{},f=d?.custom||{},p=u?.fade||{};return{name:a?.name||i?.name||i?.username||``,username:ye(a?.username||i?.username||``),meta:{title:o?.title||``,description:o?.description||``,fiveicon:o?.fiveicon||``,image:o?.image||``,og:{type:s?.type||`website`,url:s?.url||``},twitter:{card:c?.card||`summary_large_image`}},config:{pageInit:l?.pageInit||`/home`},animations:{scroll:{enabled:d?.enabled!==!1,mode:d?.mode||`smooth`,custom:{ease:f?.ease??.4,stepMin:f?.stepMin??1,stepMax:f?.stepMax??60}},fade:{enabled:p?.enabled!==!1,duration:p?.duration??300,useTranslate:p?.useTranslate!==!1,translateValue:p?.translateValue||`5px`}}}}function xe(e,{user:t=null,overview:n=null,profile:r=null,links:i=[],onOverviewChanged:a=null}={}){if(!e)throw Error(`O elemento raiz da aplicação é obrigatório.`);let o=be({overview:n,user:t,profile:r});_(e,`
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

          ${o.username?`
                <a
                  class="user-button user-button--secondary"
                  href="/@${encodeURIComponent(o.username)}"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span>
                    Ver meu Nexo
                  </span>
                </a>
              `:``}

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
                  value="${g(o.name)}"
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
                    value="${g(o.username)}"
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
                  value="${g(o.meta.title)}"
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
                >${g(o.meta.description)}</textarea>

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
                  value="${g(o.meta.fiveicon)}"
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
                  value="${g(o.meta.image)}"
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
                    ${o.meta.og.type===`website`?`selected`:``}
                  >
                    Site
                  </option>

                  <option
                    value="profile"
                    ${o.meta.og.type===`profile`?`selected`:``}
                  >
                    Perfil
                  </option>

                  <option
                    value="article"
                    ${o.meta.og.type===`article`?`selected`:``}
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
                  value="${g(o.meta.og.url)}"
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
                    ${o.meta.twitter.card===`summary_large_image`?`selected`:``}
                  >
                    Imagem grande
                  </option>

                  <option
                    value="summary"
                    ${o.meta.twitter.card===`summary`?`selected`:``}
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
                  value="${g(o.config.pageInit)}"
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
                    ${o.animations.scroll.enabled?`checked`:``}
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
                      ${o.animations.scroll.mode===`smooth`?`selected`:``}
                    >
                      Suave
                    </option>

                    <option
                      value="native"
                      ${o.animations.scroll.mode===`native`?`selected`:``}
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
                    value="${g(o.animations.scroll.custom.ease)}"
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
                    value="${g(o.animations.scroll.custom.stepMin)}"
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
                    value="${g(o.animations.scroll.custom.stepMax)}"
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
                    ${o.animations.fade.enabled?`checked`:``}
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
                    value="${g(o.animations.fade.duration)}"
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
                    ${o.animations.fade.useTranslate?`checked`:``}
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
                    value="${g(o.animations.fade.translateValue)}"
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
    `);let s=e.querySelector(`[data-overview-form]`);if(!s)return e;let c=s.querySelector(`[data-overview-submit]`),l=s.querySelector(`[data-overview-status]`);return s.addEventListener(`submit`,async e=>{if(e.preventDefault(),c?.disabled||!s.reportValidity())return;let t=new FormData(s),n=String(t.get(`name`)||``).trim(),r=ye(t.get(`username`)),i={title:String(t.get(`meta.title`)||``).trim(),description:String(t.get(`meta.description`)||``).trim(),fiveicon:String(t.get(`meta.fiveicon`)||``).trim(),image:String(t.get(`meta.image`)||``).trim(),og:{type:String(t.get(`meta.og.type`)||`website`).trim(),url:String(t.get(`meta.og.url`)||``).trim()},twitter:{card:String(t.get(`meta.twitter.card`)||`summary_large_image`).trim()}},o=String(t.get(`pageInit`)||`/home`).trim(),u={scroll:{enabled:s.querySelector(`[name="animations.scroll.enabled"]`)?.checked===!0,mode:String(t.get(`animations.scroll.mode`)||`smooth`).trim(),custom:{ease:Number(t.get(`animations.scroll.custom.ease`)),stepMin:Number(t.get(`animations.scroll.custom.stepMin`)),stepMax:Number(t.get(`animations.scroll.custom.stepMax`))}},fade:{enabled:s.querySelector(`[name="animations.fade.enabled"]`)?.checked===!0,duration:Number(t.get(`animations.fade.duration`)),useTranslate:s.querySelector(`[name="animations.fade.useTranslate"]`)?.checked===!0,translateValue:String(t.get(`animations.fade.translateValue`)||`5px`).trim()}};if(!n)l&&(l.textContent=`Informe o nome de exibição.`);else if(r.length<3||r.length>30)l&&(l.textContent=`O nome de usuário deve ter entre 3 e 30 caracteres.`);else if(!/^[a-zA-Z0-9_-]+$/.test(r))l&&(l.textContent=`O nome de usuário pode conter apenas letras, números, _ e -.`);else{Number.isFinite(u.scroll.custom.ease)||(u.scroll.custom.ease=.4),Number.isFinite(u.scroll.custom.stepMin)||(u.scroll.custom.stepMin=1),Number.isFinite(u.scroll.custom.stepMax)||(u.scroll.custom.stepMax=60),Number.isFinite(u.fade.duration)||(u.fade.duration=300),c&&(c.disabled=!0),l&&(l.textContent=`Salvando alterações...`);try{let e=await f({name:n,username:r,meta:i,pageInit:o,animations:u}),t=e?.overview||e?.data||e;typeof a==`function`&&await a(t),l&&(l.textContent=`Alterações salvas.`)}catch(e){l&&(l.textContent=e?.message||`Não foi possível salvar as alterações.`)}finally{c&&(c.disabled=!1)}}}),e}async function Se(e,{links:t=null,onChanged:n}={}){if(!e)throw Error(`O elemento raiz da aplicação é obrigatório.`);let r=Array.isArray(t)?[...t]:null;if(!r)try{let e=await ee();r=Array.isArray(e?.links)?e.links:Array.isArray(e?.data)?e.data:Array.isArray(e)?e:[]}catch(t){return _(e,`
          <section class="user-panel">

            <div
              class="user-panel__message user-panel__message--error"
            >
              ${g(t?.message||`Não foi possível carregar os links.`)}
            </div>

          </section>
        `),e}function i(){return e.querySelector(`[data-role="link-form"]`)}function a(){return e.querySelector(`[data-role="list"]`)}function o(){return e.querySelector(`[data-role="message"]`)}function s(e,t=`error`){let n=o();n&&(n.textContent=e||``,n.dataset.type=t,n.hidden=!e)}function c(){let e=a();if(!e)return;let t=Array.isArray(r)?r:[];t.length===0?(_(e,`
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
        `),re()):(_(e,t.map(e=>{let t=String(e?.id||``),n=String(e?.title||`Sem título`),r=String(e?.url||``),i=String(e?.icon||``),a=e?.enabled!==!1;return`
              <article
                class="user-link-card ${a?``:`is-disabled`}"
                data-link-id="${g(t)}"
              >

                <div class="user-link-card__main">

                  <div class="user-link-card__icon">
                    ${i?g(i):`↗`}
                  </div>

                  <div class="user-link-card__content">

                    <h2 class="user-link-card__title">
                      ${g(n)}
                    </h2>

                    <a
                      class="user-link-card__url"
                      href="${g(r)}"
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      ${g(r)}
                    </a>

                  </div>

                </div>

                <div class="user-link-card__actions">

                  <span
                    class="user-link-card__status"
                    data-status
                  >
                    ${a?`Ativo`:`Desativado`}
                  </span>

                  <button
                    type="button"
                    class="user-button user-button--small"
                    data-action="toggle"
                    data-id="${g(t)}"
                  >
                    ${a?`Desativar`:`Ativar`}
                  </button>

                  <button
                    type="button"
                    class="user-button user-button--small"
                    data-action="edit"
                    data-id="${g(t)}"
                  >
                    Editar
                  </button>

                  <button
                    type="button"
                    class="user-button user-button--small user-button--danger"
                    data-action="delete"
                    data-id="${g(t)}"
                  >
                    Excluir
                  </button>

                </div>

              </article>
            `}).join(``)),re())}function l(){let e=i();if(!e)return;e.hidden=!1,e.dataset.mode=`create`;let t=e.querySelector(`[name="id"]`),n=e.querySelector(`[name="title"]`),r=e.querySelector(`[name="url"]`),a=e.querySelector(`[name="icon"]`),o=e.querySelector(`[name="enabled"]`);t&&(t.value=``),n&&(n.value=``),r&&(r.value=``),a&&(a.value=``),o&&(o.checked=!0);let s=e.querySelector(`[data-role="form-eyebrow"]`),c=e.querySelector(`.user-links__form-title`);s&&(s.textContent=`Novo link`),c&&(c.textContent=`Adicionar link`),e.scrollIntoView({behavior:`smooth`,block:`start`})}function u(e){let t=i();if(!t)return;let n=r.find(t=>String(t?.id||``)===String(e));if(!n){s(`Link não encontrado.`);return}t.hidden=!1,t.dataset.mode=`edit`;let a=t.querySelector(`[name="id"]`),o=t.querySelector(`[name="title"]`),c=t.querySelector(`[name="url"]`),l=t.querySelector(`[name="icon"]`),u=t.querySelector(`[name="enabled"]`);a&&(a.value=String(n.id||``)),o&&(o.value=n.title||``),c&&(c.value=n.url||``),l&&(l.value=n.icon||``),u&&(u.checked=n.enabled!==!1);let d=t.querySelector(`[data-role="form-eyebrow"]`),f=t.querySelector(`.user-links__form-title`);d&&(d.textContent=`Editar link`),f&&(f.textContent=`Editar link`),t.scrollIntoView({behavior:`smooth`,block:`start`})}function d(){let e=i();e&&(e.hidden=!0)}async function f(e){e.preventDefault();let t=i();if(!t)return;s(``);let a=new FormData(t),o=String(a.get(`id`)||``).trim(),l=String(a.get(`title`)||``).trim(),u=String(a.get(`url`)||``).trim(),f=String(a.get(`icon`)||``).trim(),p=a.get(`enabled`)===`on`;if(!l){s(`Informe o título do link.`);return}if(!u){s(`Informe a URL do link.`);return}let m=t.querySelector(`[data-action="save"]`);m&&(m.disabled=!0,m.textContent=`Salvando...`);let h=t.dataset.mode===`edit`&&!!o;try{let e;e=h?await ne(o,{title:l,url:u,icon:f,enabled:p}):await te({title:l,url:u,icon:f,enabled:p});let t=Array.isArray(e?.links)?e.links:null;if(t)r=t;else{let t=e?.link||(e?.data&&!Array.isArray(e.data)?e.data:null);if(h&&t)r=r.map(e=>String(e?.id||``)===String(o)?t:e);else if(t)r=[...r,t];else{let e=await ee();r=Array.isArray(e?.links)?e.links:Array.isArray(e?.data)?e.data:Array.isArray(e)?e:r}}d(),c(),s(h?`Link atualizado com sucesso.`:`Link criado com sucesso.`,`success`),typeof n==`function`&&await n(r,e)}catch(e){s(e?.message||`Não foi possível salvar o link.`)}finally{m&&(m.disabled=!1,m.textContent=`Salvar link`)}}async function p(e){let t=r.find(t=>String(t?.id||``)===String(e));if(!t)s(`Link não encontrado.`);else try{let i=await ne(e,{title:t.title||``,url:t.url||``,icon:t.icon||``,enabled:t.enabled===!1}),a=i?.link||(i?.data&&!Array.isArray(i.data)?i.data:null);r=a?r.map(t=>String(t?.id||``)===String(e)?a:t):r.map(t=>String(t?.id||``)===String(e)?{...t,enabled:t.enabled===!1}:t),c(),s(r.find(t=>String(t?.id||``)===String(e))?.enabled===!1?`Link desativado.`:`Link ativado.`,`success`),typeof n==`function`&&await n(r,i)}catch(e){s(e?.message||`Não foi possível alterar o estado do link.`)}}async function h(e){let t=r.find(t=>String(t?.id||``)===String(e));if(!t)s(`Link não encontrado.`);else if(window.confirm(`Excluir o link "${t.title||`Sem título`}"?`))try{let t=await m(e);r=r.filter(t=>String(t?.id||``)!==String(e)),c(),s(`Link excluído com sucesso.`,`success`),typeof n==`function`&&await n(r,t)}catch(e){s(e?.message||`Não foi possível excluir o link.`)}}function re(){e.querySelectorAll(`[data-action="edit"]`).forEach(e=>{e.addEventListener(`click`,()=>{u(e.dataset.id)})}),e.querySelectorAll(`[data-action="toggle"]`).forEach(e=>{e.addEventListener(`click`,()=>{p(e.dataset.id)})}),e.querySelectorAll(`[data-action="delete"]`).forEach(e=>{e.addEventListener(`click`,()=>{h(e.dataset.id)})}),e.querySelectorAll(`[data-action="new"]`).forEach(e=>{e.addEventListener(`click`,l)})}function ie(){let e=i();e&&(e.addEventListener(`submit`,f),e.querySelector(`[data-action="cancel"]`)?.addEventListener(`click`,d))}function ae(){_(e,`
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
      `),c(),ie()}return ae(),e}var Ce={id:``,title:``,type:`page`,style:`default`,settings:{},content:{}};function we(e){return Array.isArray(e)?e.filter(e=>e&&typeof e==`object`&&!Array.isArray(e)):[]}function S(e={}){return{...Ce,...e,id:typeof e.id==`string`?e.id:``,title:typeof e.title==`string`?e.title:``,type:typeof e.type==`string`?e.type:`page`,style:typeof e.style==`string`?e.style:`default`,settings:e.settings&&typeof e.settings==`object`&&!Array.isArray(e.settings)?e.settings:{},content:e.content&&typeof e.content==`object`&&!Array.isArray(e.content)?e.content:{}}}function Te(e){return e.length?`
    <div class="dashboard-pages__list">

      ${e.map(e=>{let t=S(e);return`
          <article
            class="dashboard-pages__item"
            data-page-id="${g(t.id)}"
          >

            <div class="dashboard-pages__item-content">

              <div class="dashboard-pages__item-title">
                ${g(t.title||`Página sem título`)}
              </div>

              <div class="dashboard-pages__item-meta">
                <span>
                  ${g(t.id)}
                </span>

                <span>
                  ${g(t.type)}
                </span>

                <span>
                  Estilo:
                  ${g(t.style)}
                </span>
              </div>

            </div>

            <div class="dashboard-pages__item-actions">

              <button
                type="button"
                class="user-button user-button--secondary"
                data-action="edit-page"
                data-page-id="${g(t.id)}"
              >
                Editar
              </button>

              <button
                type="button"
                class="user-button user-button--danger"
                data-action="delete-page"
                data-page-id="${g(t.id)}"
              >
                Excluir
              </button>

            </div>

          </article>
        `}).join(``)}

    </div>
  `:`
      <div class="user-panel__empty">
        <div class="user-panel__empty-title">
          Nenhuma página criada
        </div>

        <div class="user-panel__empty-description">
          Crie sua primeira página para começar
          a estruturar o conteúdo do seu Nexo.
        </div>
      </div>
    `}function Ee(e=Ce){let t=S(e),n=!!t.id;return`
    <section
      class="dashboard-pages__editor"
      data-role="page-editor"
    >

      <div class="user-panel__header">

        <div>
          <h2 class="user-panel__title">
            ${n?`Editar página`:`Nova página`}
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
            value="${g(t.title)}"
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
            value="${g(t.id)}"
            placeholder="Ex.: sobre-mim"
            autocomplete="off"
            ${n?`readonly`:``}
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
            value="${g(t.type)}"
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
            value="${g(t.style)}"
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
            ${n?`Salvar alterações`:`Criar página`}
          </button>

        </div>

        <div
          class="dashboard-pages__form-message"
          data-role="page-form-message"
          hidden
        ></div>

      </form>

    </section>
  `}function De(e){return`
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
          ${Te(e)}
        </div>

        <div
          data-role="page-editor-container"
        ></div>

      </div>

    </section>
  `}async function Oe(e,t={}){let n=await fetch(e,{credentials:`same-origin`,...t,headers:{"Content-Type":`application/json`,...t.headers||{}}}),r=null;try{r=await n.json()}catch{r=null}if(!n.ok){let e=r?.error||r?.message||`Não foi possível concluir a solicitação.`;throw Error(e)}return r}async function ke(){return Oe(`/api/user/pages`,{method:`GET`})}async function Ae(e){return Oe(`/api/user/pages`,{method:`PUT`,body:JSON.stringify({pages:e})})}function je(e){return Array.isArray(e)?e:Array.isArray(e?.pages)?e.pages:Array.isArray(e?.data)?e.data:[]}function C(e,t=``){let n=document.querySelector(`[data-role="page-form-message"]`);n&&(n.textContent=e,n.hidden=!1,n.classList.toggle(`is-error`,t===`error`),n.classList.toggle(`is-success`,t===`success`))}function Me(){let e=document.querySelector(`[data-role="page-form-message"]`);e&&(e.textContent=``,e.hidden=!0,e.classList.remove(`is-error`,`is-success`))}function Ne(e){let t=document.querySelector(`[data-role="page-editor-container"]`);t&&(_(t,Ee(e)),t.scrollIntoView({behavior:`smooth`,block:`start`}))}function Pe(){let e=document.querySelector(`[data-role="page-editor-container"]`);e&&_(e,``)}async function Fe(e){let t=document.querySelector(`[data-role="pages-list"]`);t&&_(t,Te(e))}async function Ie(e,{pages:t=[],onPagesChanged:n}={}){let r=we(t);try{r.length||(r=je(await ke()))}catch(e){console.error(`Erro ao carregar páginas:`,e)}return _(e,De(r)),e.querySelector(`[data-action="new-page"]`)?.addEventListener(`click`,()=>{Me(),Ne({...Ce})}),e.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-action="edit-page"]`);if(t){let e=t.dataset.pageId,n=r.find(t=>S(t).id===e);if(!n)return;Ne(n);return}let i=e.target.closest(`[data-action="delete-page"]`);if(i){let e=i.dataset.pageId,t=r.find(t=>S(t).id===e);if(!t)return;let a=S(t).title||e;if(!window.confirm(`Excluir a página "${a}"?`))return;let o=r.filter(t=>S(t).id!==e);try{r=je(await Ae(o)),r.length||(r=o),await Fe(r),Pe(),typeof n==`function`&&await n(r)}catch(e){console.error(`Erro ao excluir página:`,e),window.alert(e.message||`Não foi possível excluir a página.`)}}else e.target.closest(`[data-action="cancel-page"]`)&&Pe()}),e.addEventListener(`submit`,async e=>{let t=e.target.closest(`[data-role="page-form"]`);if(!t)return;e.preventDefault(),Me();let i=new FormData(t),a=String(i.get(`title`)||``).trim(),o=String(i.get(`id`)||``).trim(),s=String(i.get(`type`)||`page`).trim(),c=String(i.get(`style`)||`default`).trim();if(!a){C(`O título da página é obrigatório.`,`error`);return}if(!o){C(`O identificador da página é obrigatório.`,`error`);return}if(!/^[a-zA-Z0-9_-]+$/.test(o)){C(`O identificador pode conter apenas letras, números, "_" e "-".`,`error`);return}let l=r.find(e=>S(e).id===o),u=t.querySelector(`[name="id"]`)?.readOnly?o:null;if(l&&u!==o){C(`Já existe uma página com esse identificador.`,`error`);return}let d=S({...l||{},id:o,title:a,type:s||`page`,style:c||`default`}),f;f=l?r.map(e=>S(e).id===o?d:e):[...r,d];try{let e=t.querySelector(`[type="submit"]`);e&&(e.disabled=!0),r=je(await Ae(f)),r.length||(r=f),await Fe(r),Pe(),typeof n==`function`&&await n(r)}catch(e){console.error(`Erro ao salvar página:`,e),C(e.message||`Não foi possível salvar a página.`,`error`);let n=t.querySelector(`[type="submit"]`);n&&(n.disabled=!1)}}),e}function Le(e,{user:t=null,onLogout:n}={}){if(!e)throw Error(`O elemento raiz da aplicação é obrigatório.`);let r=t||{},i=r.name||r.username||`Usuário`,a=r.username||``,o=r.email||``;_(e,`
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
                ${g(i)}
              </strong>

            </div>

            <div class="user-settings__account-row">

              <span class="user-settings__account-label">
                Nome de usuário
              </span>

              <strong class="user-settings__account-value">
                ${a?`@${g(a)}`:`—`}
              </strong>

            </div>

            <div class="user-settings__account-row">

              <span class="user-settings__account-label">
                E-mail
              </span>

              <strong class="user-settings__account-value">
                ${o?g(o):`—`}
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

          ${a?`
                <div class="user-settings__public">

                  <div class="user-settings__public-address">

                    <span>
                      Endereço público
                    </span>

                    <strong>
                      /@${g(a)}
                    </strong>

                  </div>

                  <a
                    class="user-button user-button--secondary"
                    href="/@${encodeURIComponent(a)}"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Abrir meu Nexo
                  </a>

                </div>
              `:`
                <div class="user-panel__message">
                  Seu nome de usuário ainda não foi configurado.
                </div>
              `}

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
    `);let c=e.querySelector(`[data-action="logout"]`),l=e.querySelector(`[data-role="message"]`);function u(e,t=`error`){l&&(l.textContent=e||``,l.dataset.type=t,l.hidden=!e)}return c?.addEventListener(`click`,async()=>{if(window.confirm(`Deseja realmente sair da sua conta?`)){c.disabled=!0,c.textContent=`Saindo...`,u(``);try{await s(),u(`Sessão encerrada.`,`success`),typeof n==`function`&&await n()}catch(e){u(e?.message||`Não foi possível encerrar a sessão.`),c.disabled=!1,c.textContent=`Sair da conta`}}}),e}var Re={component:`background-color`,appearance:{light:{},dark:{}}},w=null,T=null,E=null,D=[];function ze(e){return(Array.isArray(e)?e.map((e,t)=>[String(t),e]):e?.background&&typeof e.background==`object`&&!Array.isArray(e.background)?Object.entries(e.background):[]).map(([e,t])=>{if(!t||typeof t!=`object`||Array.isArray(t))return null;let n=typeof t.model==`string`&&t.model.trim()?t.model.trim():e,r=typeof t.category==`string`&&t.category.trim()?t.category.trim():`background`,i=typeof t.component==`string`&&t.component.trim()?t.component.trim():`${r}-${n}`;return r!==`background`||!/^[a-zA-Z0-9_-]+$/.test(n)||!/^[a-zA-Z0-9_-]+$/.test(i)||typeof t.title!=`string`||!t.title.trim()?null:{component:i,category:r,model:n,title:t.title.trim(),description:typeof t.description==`string`?t.description.trim():``,appearance:t.appearance&&typeof t.appearance==`object`&&!Array.isArray(t.appearance)?structuredClone(t.appearance):{}}}).filter(Boolean)}function O(e){if(!e||typeof e!=`object`||Array.isArray(e))return{...Re,appearance:{light:{},dark:{}}};let t=e.appearance&&typeof e.appearance==`object`&&!Array.isArray(e.appearance)?e.appearance:{};return{...e,component:typeof e.component==`string`&&e.component.trim()?e.component.trim():Re.component,appearance:{...t}}}async function Be(){let e=await fetch(`/api/user/models?category=background`,{method:`GET`,credentials:`same-origin`,headers:{Accept:`application/json`}}),t=null;try{t=await e.json()}catch{t=null}if(!e.ok)throw Error(t?.error||`Não foi possível carregar os modelos de fundo.`);if(!t||typeof t!=`object`||Array.isArray(t))throw Error(`A resposta dos modelos de fundo é inválida.`);if(!Array.isArray(t.models)&&(!t.models?.background||typeof t.models.background!=`object`||Array.isArray(t.models.background)))throw Error(`A lista de modelos de fundo é inválida.`);return ze(t.models)}function k(e,t=`light`){let n=e?.appearance,r=n?.[t]?.[`--bg-color`];if(typeof r==`string`&&/^#[0-9a-fA-F]{6}$/.test(r.trim()))return r.trim();let i=n?.color;return t===`light`&&typeof i==`string`&&/^#[0-9a-fA-F]{6}$/.test(i.trim())?i.trim():`#ffffff`}function Ve(e,t,n=`both`){let r=O(e),i=r.appearance&&typeof r.appearance==`object`?r.appearance:{},a=i.light&&typeof i.light==`object`&&!Array.isArray(i.light)?i.light:{},o=i.dark&&typeof i.dark==`object`&&!Array.isArray(i.dark)?i.dark:{};return{...r,appearance:{...i,light:n===`dark`?a:{...a,"--bg-color":t},dark:n===`light`?o:{...o,"--bg-color":t}}}}function A(e){return typeof e!=`string`||!e.trim()?null:D.find(t=>t.component===e)||null}function He(e,t){return!Array.isArray(D)||D.length===0?`
      <div class="nexo-background-models-empty">
        <p>
          Nenhum modelo de fundo disponível.
        </p>
      </div>
    `:D.map(n=>{let r=n.component===e,i=r&&n.component===t.component?k(t):k({appearance:n.appearance});return`
        <button
          type="button"
          class="nexo-background-style-card ${r?`is-selected`:``}"
          aria-pressed="${r}"
          data-background-model="${g(n.component)}"
        >
          <span
            class="nexo-background-style-preview"
            style="--preview-color: ${g(i)}"
            data-background-preview="${g(n.component)}"
            aria-hidden="true"
          ></span>

          <span
            class="nexo-background-style-content"
          >
            <strong>
              ${g(n.title)}
            </strong>
            ${n.description?`<span>${g(n.description)}</span>`:``}
          </span>
          <span class="nexo-background-style-selected">
            ${r?`Selecionado`:`Selecionar`}
          </span>
        </button>
      `}).join(``)}function Ue(e,t,n){let r=`background-color-${e}`;return`
    <div class="nexo-form-field nexo-background-color-field">
      <label for="${r}">
        ${g(t)}
      </label>

      <div class="nexo-background-color-control">
        <input
          id="${r}"
          type="color"
          value="${g(n)}"
          data-background-color-picker="${e}"
        />

        <input
          id="${r}-text"
          type="text"
          value="${g(n)}"
          placeholder="#ffffff"
          autocomplete="off"
          maxlength="7"
          aria-label="${g(`${t}, código hexadecimal`)}"
          data-background-color-text="${e}"
        />
      </div>
    </div>
  `}function We(e,t=!1){let n=t?[Ue(`light`,`Cor para o tema claro`,k(e,`light`)),Ue(`dark`,`Cor para o tema escuro`,k(e,`dark`))].join(``):Ue(`both`,`Cor do fundo`,k(e));return`
    <div class="nexo-background-settings">

      <div
        class="nexo-background-settings-header"
      >
        <div>
          <h3>
            Personalização
          </h3>

          <p>
            ${t?`Defina cores diferentes para os temas claro e escuro.`:`Escolha a cor usada nos temas claro e escuro.`}
          </p>
        </div>
      </div>

      <div class="nexo-background-color-fields">
        ${n}
      </div>

    </div>
  `}function Ge(e){return`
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
            ${g(A(e)?.title||`Este modelo`)}
            ainda não estão disponíveis.
          </p>

        </div>
      </div>

    </div>
  `}function Ke(e){let t=A(e.component);return t?t.component===`background-color`?We(e):t.component===`background-map`?We(e,!0):Ge(e.component):Ge(e.component)}function qe(e){let t=O(E);E=t,_(e,`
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
            ${He(t.component,t)}
          </div>

        </div>

        <div
          class="nexo-background-customization"
        >
          ${Ke(t)}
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
    `),Je(e)}function Je(e){e.querySelectorAll(`[data-background-model]`).forEach(t=>{t.addEventListener(`click`,()=>{let n=A(t.dataset.backgroundModel);if(!n)return;let r=O(E);E={...r,component:n.component,appearance:r.component===n.component?r.appearance:structuredClone(n.appearance)},qe(e)})}),e.querySelectorAll(`[data-background-color-picker]`).forEach(t=>{let n=t.dataset.backgroundColorPicker,r=e.querySelector(`[data-background-color-text="${n}"]`);r&&(t.addEventListener(`input`,()=>{E=Ve(E,t.value,n),r.value=t.value,r.removeAttribute(`aria-invalid`),Ye(e,n)}),r.addEventListener(`input`,()=>{let i=r.value.trim();/^#[0-9a-fA-F]{6}$/.test(i)?(r.removeAttribute(`aria-invalid`),E=Ve(E,i,n),t.value=i,Ye(e,n)):r.setAttribute(`aria-invalid`,`true`)}))});let t=e.querySelector(`[data-background-save]`);t&&t.addEventListener(`click`,async()=>{await Xe(e,t)})}function Ye(e,t){let n=k(E,t===`both`?`light`:t);e.querySelectorAll(`[data-background-preview]`).forEach(e=>{e.dataset.backgroundPreview===E.component&&e.style.setProperty(`--preview-color`,n)})}async function Xe(e,t){let n=e.querySelector(`[data-background-status]`);if(e.querySelector(`[aria-invalid="true"]`)){n&&(n.textContent=`Corrija o código de cor antes de salvar.`,n.hidden=!1);return}if(!w||!T){n&&(n.textContent=`Não foi possível preparar as alterações para salvar.`,n.hidden=!1);return}let r=t.textContent;t.disabled=!0,t.textContent=`Salvando...`;try{let e=O(E);if(!A(e.component))throw Error(`O modelo de fundo selecionado não está disponível.`);let i={...T,background:e},a=await ie({...w,models:i}),o=a?.appearance||w,s=a?.models||i;w={...o},T={...s},E=O(T.background),n&&(n.textContent=`Aparência salva.`,n.hidden=!1),setTimeout(()=>{t.isConnected&&(t.textContent=r)},1200)}catch(e){console.error(`Erro ao salvar o fundo:`,e),n&&(n.textContent=e?.message||`Não foi possível salvar a aparência.`,n.hidden=!1),setTimeout(()=>{t.isConnected&&(t.textContent=r)},1800)}finally{t.disabled=!1}}async function Ze(e,{onSaved:t}={}){if(e)try{let n=await re();if(w=n&&typeof n==`object`&&!Array.isArray(n)&&n.appearance||{},T=n&&typeof n==`object`&&!Array.isArray(n)&&n.models&&typeof n.models==`object`&&!Array.isArray(n.models)?n.models:{},D=await Be(),E=O(T.background),!A(E.component)&&D.length>0&&(E={...E,component:D[0].component}),qe(e),t){let n=e.querySelector(`[data-background-save]`);n&&n.addEventListener(`click`,()=>{t({...w,models:{...T,background:O(E)}})})}}catch(t){console.error(`Erro ao carregar a configuração do fundo:`,t),D=[],_(e,`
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
      `)}}async function Qe(e,t={}){let n=typeof FormData<`u`&&t.body instanceof FormData,r={...t.headers||{}};n||(r[`Content-Type`]=`application/json`);let i=await fetch(e,{credentials:`same-origin`,...t,headers:r}),a=null;try{a=await i.json()}catch{a=null}if(!i.ok){let e=a?.error||a?.message||`Não foi possível concluir a solicitação.`;throw Error(e)}return a}var $e=new Set([`images`,`icons`,`media`]);function et(e){if(typeof e!=`string`||!$e.has(e))throw Error(`Tipo de asset inválido.`);return e}function tt(e){if(typeof e!=`string`||!e.trim())throw Error(`O nome do asset é obrigatório.`);let t=e.trim();if(t.length>80)throw Error(`O nome do asset deve ter no máximo 80 caracteres.`);if(!/^[a-zA-Z0-9_-]+$/.test(t))throw Error(`O nome do asset pode conter apenas letras, números, "_" e "-".`);return t}function nt(e){if(typeof File>`u`||!(e instanceof File))throw Error(`O arquivo selecionado é inválido.`);return e}async function rt(e){et(e);let t=await Qe(`/api/user/assets/${encodeURIComponent(e)}`);return Array.isArray(t?.assets)?t.assets:[]}async function it(e,t,n){et(e);let r=tt(n),i=nt(t),a=new FormData;return a.append(`name`,r),a.append(`file`,i,i.name),(await Qe(`/api/user/assets/${encodeURIComponent(e)}`,{method:`POST`,body:a}))?.asset||null}async function at(e,t,n){et(e);let r=tt(t),i=nt(n),a=new FormData;return a.append(`file`,i,i.name),(await Qe(`/api/user/assets/${encodeURIComponent(e)}/${encodeURIComponent(r)}`,{method:`PUT`,body:a}))?.asset||null}async function ot(e,t){et(e);let n=tt(t);return Qe(`/api/user/assets/${encodeURIComponent(e)}/${encodeURIComponent(n)}`,{method:`DELETE`})}async function st(e){return rt(e)}async function ct({type:e,name:t,file:n}){return it(e,n,t)}async function lt({type:e,name:t,file:n}){return at(e,t,n)}async function ut({type:e,name:t}){return ot(e,t)}function j(e){return String(e??``).replace(/&/g,`&amp;`).replace(/</g,`&lt;`).replace(/>/g,`&gt;`).replace(/"/g,`&quot;`).replace(/'/g,`&#039;`)}function dt(e){return e&&typeof e.url==`string`&&e.url.trim()?e.url:e&&typeof e.publicUrl==`string`&&e.publicUrl.trim()?e.publicUrl:``}function ft(e){return typeof e!=`number`||!Number.isFinite(e)||e<0?``:e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:e<0x40000000?`${(e/1048576).toFixed(1)} MB`:`${(e/0x40000000).toFixed(1)} GB`}function pt(e){return e&&typeof e.mime==`string`&&e.mime.trim()?e.mime:`Imagem`}var M={assets:[],loading:!1,submitting:!1,modalOpen:!1,editing:null,selectedFile:null,previewUrl:null,nameError:``,fileError:``,formError:``};function N(){M.previewUrl&&URL.revokeObjectURL(M.previewUrl),M.previewUrl=null}function mt(e){N(),e instanceof File&&(M.previewUrl=URL.createObjectURL(e))}function ht(){N(),M.modalOpen=!1,M.editing=null,M.selectedFile=null,M.submitting=!1,M.nameError=``,M.fileError=``,M.formError=``}function gt(){N(),M.modalOpen=!0,M.editing=null,M.selectedFile=null,M.nameError=``,M.fileError=``,M.formError=``,P(),requestAnimationFrame(()=>{document.querySelector(`[data-user-image-name]`)?.focus()})}function _t(e){N(),M.modalOpen=!0,M.editing=e,M.selectedFile=null,M.nameError=``,M.fileError=``,M.formError=``,P(),requestAnimationFrame(()=>{document.querySelector(`[data-image-dropzone]`)?.focus()})}function vt(e){let t=String(e??``).trim();return t?t.length>80?`O nome pode ter no máximo 80 caracteres.`:/^[a-zA-Z0-9_-]+$/.test(t)?``:`Use apenas letras, números, hífen (-) ou sublinhado (_).`:`Informe um nome para a imagem.`}function yt(e){return e instanceof File?!e.type||!e.type.startsWith(`image/`)?`O arquivo selecionado não é uma imagem válida.`:``:`Selecione uma imagem.`}function bt(){M.nameError=``,M.fileError=``,M.formError=``;let e=document.querySelector(`[data-user-image-name]`)?.value?.trim()||``;return!(!M.editing&&(M.nameError=vt(e),M.nameError)||(M.fileError=yt(M.selectedFile),M.fileError))}function xt(e){let t=typeof e?.name==`string`?e.name:``,n=dt(e),r=pt(e),i=ft(e?.size);return`
    <article
      class="user-image-card"
    >

      <div class="user-image-card__preview">

        ${n?`
              <img
                src="${j(n)}"
                alt="${j(t)}"
                loading="lazy"
              >
            `:`
              <div class="user-image-card__no-preview">
                <span>Imagem</span>
              </div>
            `}

        <div class="user-image-card__overlay">

          <button
            type="button"
            class="user-image-card__overlay-button"
            data-image-replace="${j(t)}"
          >
            Substituir
          </button>

        </div>

      </div>

      <div class="user-image-card__content">

        <div class="user-image-card__info">

          <div
            class="user-image-card__name"
            title="${j(t)}"
          >
            ${j(t)}
          </div>

          <div class="user-image-card__meta">

            <span>
              ${j(r)}
            </span>

            ${i?`
                  <span>
                    ${j(i)}
                  </span>
                `:``}

          </div>

        </div>

        <div class="user-image-card__actions">

          <button
            type="button"
            class="btn btn-danger"
            data-image-delete="${j(t)}"
          >
            Excluir
          </button>

        </div>

      </div>

    </article>
  `}function St(){return`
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
  `}function Ct(){return`
    <div class="user-images-loading">

      <div class="user-images-loading__spinner"></div>

      <span>
        Carregando imagens...
      </span>

    </div>
  `}function wt(){let e=M.editing!==null,t=e?`Substituir imagem`:`Adicionar imagem`,n=e?`Escolha uma nova imagem para substituir o arquivo atual.`:`Envie uma imagem para adicioná-la à sua galeria.`,r=e?M.editing:``;return`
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
                ${j(t)}
              </h3>

              <p>
                ${j(n)}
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

            ${e?`
                  <div class="user-image-form__current">

                    <span class="user-image-form__current-label">
                      Imagem selecionada
                    </span>

                    <strong>
                      ${j(M.editing)}
                    </strong>

                  </div>
                `:`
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
                      class="user-image-field__input ${M.nameError?`is-error`:``}"
                      data-user-image-name
                      maxlength="80"
                      autocomplete="off"
                      placeholder="ex.: foto-perfil"
                      value="${j(r)}"
                    >

                    ${M.nameError?`
                          <div class="user-image-field__error">
                            ${j(M.nameError)}
                          </div>
                        `:`
                          <div class="user-image-field__help">
                            Use letras, números, hífen (-) ou
                            sublinhado (_).
                          </div>
                        `}

                  </div>
                `}

            <div class="user-image-field">

              <label class="user-image-field__label">
                Arquivo
                <span>*</span>
              </label>

              <div
                class="user-image-dropzone ${M.selectedFile?`has-file`:``} ${M.fileError?`is-error`:``}"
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

                ${M.selectedFile&&M.previewUrl?`
                      <div class="user-image-dropzone__preview">

                        <img
                          src="${j(M.previewUrl)}"
                          alt="Pré-visualização"
                        >

                      </div>
                    `:`
                      <div class="user-image-dropzone__icon">
                        +
                      </div>
                    `}

                <div class="user-image-dropzone__content">

                  ${M.selectedFile?`
                        <strong>
                          ${j(M.selectedFile.name)}
                        </strong>

                        <span>
                          ${j(ft(M.selectedFile.size))}
                        </span>
                      `:`
                        <strong>
                          Arraste uma imagem aqui
                        </strong>

                        <span>
                          ou clique para selecionar
                        </span>
                      `}

                </div>

              </div>

              ${M.fileError?`
                    <div class="user-image-field__error">
                      ${j(M.fileError)}
                    </div>
                  `:`
                    <div class="user-image-field__help">
                      JPG, PNG, WebP, GIF, AVIF e outros
                      formatos de imagem compatíveis.
                    </div>
                  `}

            </div>

            ${M.formError?`
                  <div class="user-image-form__error">
                    ${j(M.formError)}
                  </div>
                `:``}

          </div>

          <div class="user-image-form__footer">

            <button
              type="button"
              class="btn btn-secondary"
              data-image-modal-close
              ${M.submitting?`disabled`:``}
            >
              Cancelar
            </button>

            <button
              type="button"
              class="btn btn-primary"
              data-image-submit
              ${M.submitting?`disabled`:``}
            >
              ${M.submitting?`Salvando...`:e?`Substituir imagem`:`Adicionar imagem`}
            </button>

          </div>

        </div>

      </div>

    </div>
  `}function P(){let e=document.querySelector(`[data-user-images-panel]`);e&&(M.loading?e.innerHTML=Ct():(e.innerHTML=`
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
              ${M.assets.length}
              ${M.assets.length===1?`imagem`:`imagens`}
            </span>

            <button
              type="button"
              class="btn btn-primary"
              data-image-add
              ${M.modalOpen?`disabled`:``}
            >
              + Adicionar imagem
            </button>

          </div>

        </div>

      </header>

      ${M.assets.length?`
            <section class="user-images-gallery">

              ${M.assets.map(xt).join(``)}

            </section>
          `:St()}

      ${M.modalOpen?wt():``}

    </div>
  `,jt(e)))}async function Tt(){M.loading=!0,P();try{M.assets=await st(`images`)}catch(e){M.assets=[],console.error(`Erro ao carregar imagens:`,e)}finally{M.loading=!1,P()}}function Et(e){if(!(e instanceof File))return;M.fileError=``,M.formError=``;let t=yt(e);t?(M.selectedFile=null,N(),M.fileError=t,P()):(M.selectedFile=e,mt(e),P())}async function Dt(){if(M.submitting)return;if(!bt()){P(),requestAnimationFrame(()=>{M.nameError?document.querySelector(`[data-user-image-name]`)?.focus():document.querySelector(`[data-image-dropzone]`)?.focus()});return}let e=M.editing||document.querySelector(`[data-user-image-name]`)?.value?.trim();if(!e)M.nameError=`Informe um nome para a imagem.`,P(),requestAnimationFrame(()=>{document.querySelector(`[data-user-image-name]`)?.focus()});else{M.submitting=!0,M.formError=``,P();try{M.editing?await lt({type:`images`,name:e,file:M.selectedFile}):await ct({type:`images`,name:e,file:M.selectedFile}),ht(),await Tt()}catch(e){M.submitting=!1,M.formError=e?.message||`Não foi possível salvar a imagem.`,P()}}}async function Ot(e){if(e&&window.confirm(`Excluir a imagem "${e}"?\n\nEssa ação não poderá ser desfeita.`))try{await ut({type:`images`,name:e}),await Tt()}catch(e){window.alert(e?.message||`Não foi possível excluir a imagem.`)}}function kt(){M.submitting||(ht(),P())}function At(e){e.key===`Escape`&&M.modalOpen&&kt()}function jt(e){e.querySelectorAll(`[data-image-add]`).forEach(e=>{e.addEventListener(`click`,gt)}),e.querySelectorAll(`[data-image-submit]`).forEach(e=>{e.addEventListener(`click`,Dt)}),e.querySelectorAll(`[data-image-replace]`).forEach(e=>{e.addEventListener(`click`,()=>{_t(e.dataset.imageReplace)})}),e.querySelectorAll(`[data-image-delete]`).forEach(e=>{e.addEventListener(`click`,()=>{Ot(e.dataset.imageDelete)})}),e.querySelectorAll(`[data-image-modal-close]`).forEach(e=>{e.addEventListener(`click`,kt)});let t=e.querySelector(`[data-user-image-file]`),n=e.querySelector(`[data-image-dropzone]`);t&&t.addEventListener(`change`,()=>{let e=t.files?.[0];e&&Et(e)}),n&&t&&(n.addEventListener(`click`,()=>{t.click()}),n.addEventListener(`keydown`,e=>{(e.key===`Enter`||e.key===` `)&&(e.preventDefault(),t.click())}),n.addEventListener(`dragover`,e=>{e.preventDefault(),e.stopPropagation(),n.classList.add(`is-dragging`)}),n.addEventListener(`dragleave`,e=>{e.preventDefault(),e.stopPropagation(),n.classList.remove(`is-dragging`)}),n.addEventListener(`drop`,e=>{e.preventDefault(),e.stopPropagation(),n.classList.remove(`is-dragging`);let t=e.dataTransfer?.files?.[0];t&&Et(t)}));let r=e.querySelector(`[data-user-image-name]`);r&&(r.addEventListener(`input`,()=>{M.nameError=``,M.formError=``,r.classList.remove(`is-error`)}),r.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),Dt())}))}function Mt(e){e&&(document.removeEventListener(`keydown`,At),document.addEventListener(`keydown`,At),N(),M={assets:[],loading:!1,submitting:!1,modalOpen:!1,editing:null,selectedFile:null,previewUrl:null,nameError:``,fileError:``,formError:``},e.innerHTML=`
    <div data-user-images-panel></div>
  `,Tt())}var F={initialized:!1,assets:[],loading:!1,uploading:!1,editing:null,modalOpen:!1,uploadMethod:`file`,selectedFile:null,svgText:``,dragActive:!1};async function I(e,t={}){let n=await fetch(e,{credentials:`same-origin`,...t}),r=null;try{r=await n.json()}catch{r=null}if(!n.ok)throw Error(r?.error||`Não foi possível realizar a operação.`);return r}async function Nt(){F.loading=!0;try{let e=await I(`/api/user/assets/icons`);F.assets=Array.isArray(e?.assets)?e.assets:[]}finally{F.loading=!1}}function Pt(e){return!e||typeof e.url!=`string`?``:e.url}function Ft(e){return!e||typeof e.name!=`string`?``:e.name}function It(e){return!e||typeof e.mime!=`string`?``:e.mime}function Lt(e){return It(e)===`image/gif`}function Rt(e){return It(e)===`image/svg+xml`}function zt(e){return typeof e!=`number`||!Number.isFinite(e)||e<0?``:e<1024?`${e} B`:e<1048576?`${(e/1024).toFixed(1)} KB`:e<0x40000000?`${(e/1048576).toFixed(1)} MB`:`${(e/0x40000000).toFixed(1)} GB`}function Bt(e){return Lt(e)?`GIF`:Rt(e)?`SVG`:`Ícone`}function Vt(){return F.selectedFile&&F.selectedFile.name||``}function Ht(){return F.selectedFile?zt(F.selectedFile.size):``}function Ut(){if(!F.selectedFile)return``;if(F.selectedFile.type===`image/svg+xml`)return`SVG`;if(F.selectedFile.type===`image/gif`)return`GIF`;let e=F.selectedFile.name||``;return e.toLowerCase().endsWith(`.svg`)?`SVG`:e.toLowerCase().endsWith(`.gif`)?`GIF`:`Arquivo`}function Wt(e){if(typeof e!=`string`)return``;let t=e.split(`.`);return t.length<2?``:t.pop().toLowerCase()}function Gt(e){if(!e)return!1;let t=Wt(e.name),n=e.type;return t===`svg`||t===`gif`||n===`image/svg+xml`||n===`image/gif`}function Kt(e){return typeof e==`string`?e.trim().replace(/\.[^/.]+$/,``).replace(/[^a-zA-Z0-9_-]/g,`-`).replace(/-+/g,`-`).replace(/^[-_]+|[-_]+$/g,``).slice(0,80):``}function qt(e){let t=typeof e==`string`?e.trim():``;if(!t)throw Error(`Cole o código SVG antes de continuar.`);if(!/<svg[\s>]/i.test(t)||!/<\/svg>/i.test(t))throw Error(`O conteúdo informado não parece ser um SVG válido.`);return new File([t],`icon.svg`,{type:`image/svg+xml`})}function L(){F.uploadMethod=`file`,F.selectedFile=null,F.svgText=``,F.dragActive=!1}function Jt(){return F.uploadMethod===`svg`?qt(F.svgText):F.selectedFile}function R(e){return e===`upload`?`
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
    `:e===`edit`?`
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
    `:e===`trash`?`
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
    `:e===`close`?`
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
    `:e===`image`?`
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
    `:e===`file`?`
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
    `:e===`code`?`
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
    `:``}function Yt(e){let t=Pt(e);return t?`
    <div class="user-asset-card__preview">
      <img
        src="${g(t)}"
        alt="${g(Ft(e))}"
        loading="lazy"
      >
    </div>
  `:`
      <div class="user-asset-card__preview">
        ${R(`image`)}
      </div>
    `}function Xt(e){let t=Ft(e),n=Bt(e),r=zt(e.size);return`
    <article
      class="user-asset-card user-icon-card"
      data-icon-name="${g(t)}"
    >

      ${Yt(e)}

      <div class="user-asset-card__body">

        <div class="user-asset-card__header">

          <div
            class="user-asset-card__name"
            title="${g(t)}"
          >
            ${g(t)}
          </div>

          <span class="user-asset-card__type">
            ${g(n)}
          </span>

        </div>

        <div class="user-asset-card__meta">

          ${r?`
                <span>
                  ${g(r)}
                </span>
              `:``}

          <span>
            Ícone
          </span>

        </div>

        <div class="user-asset-card__actions">

          <button
            type="button"
            class="user-asset-card__button"
            data-action="edit"
            data-name="${g(t)}"
          >
            ${R(`edit`)}

            <span>
              Substituir
            </span>
          </button>

          <button
            type="button"
            class="user-asset-card__button user-asset-card__button--danger"
            data-action="delete"
            data-name="${g(t)}"
          >
            ${R(`trash`)}

            <span>
              Excluir
            </span>
          </button>

        </div>

      </div>

    </article>
  `}function Zt(){return`
    <div class="user-assets-empty">

      <div class="user-assets-empty__icon">
        ${R(`image`)}
      </div>

      <h3>
        Nenhum ícone cadastrado
      </h3>

      <p>
        Seus ícones SVG e GIF aparecerão aqui
        depois que você adicionar o primeiro arquivo.
      </p>

    </div>
  `}function Qt(){return F.loading?`
      <div class="user-assets-loading">
        Carregando ícones...
      </div>
    `:F.assets.length?`
    <div class="user-assets-grid">
      ${F.assets.map(Xt).join(``)}
    </div>
  `:Zt()}function $t(){if(!F.selectedFile)return``;let e=Vt(),t=Ht(),n=Ut(),r=``;return F.selectedFile&&(r=`
      <img
        src="${g(URL.createObjectURL(F.selectedFile))}"
        alt=""
        class="user-icon-upload__preview-image"
      >
    `),`
    <div
      class="user-icon-upload__selected"
    >

      <div
        class="user-icon-upload__selected-preview"
      >
        ${r}
      </div>

      <div
        class="user-icon-upload__selected-info"
      >

        <strong
          title="${g(e)}"
        >
          ${g(e)}
        </strong>

        <span>
          ${g(n)}
          ${t?` · ${g(t)}`:``}
        </span>

      </div>

      <button
        type="button"
        class="user-icon-upload__selected-remove"
        data-action="remove-file"
        aria-label="Remover arquivo"
      >
        ${R(`close`)}
      </button>

    </div>
  `}function en(){return F.selectedFile?`
      <div class="user-icon-upload__file-state">
        ${$t()}

        <button
          type="button"
          class="user-icon-upload__change"
          data-action="choose-file"
        >
          Escolher outro arquivo
        </button>
      </div>
    `:`
    <div
      class="
        user-icon-upload__dropzone
        ${F.dragActive?`is-dragging`:``}
      "
      data-dropzone
    >

      <div
        class="user-icon-upload__dropzone-icon"
      >
        ${R(`upload`)}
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
  `}function tn(){return`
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
      >${g(F.svgText)}</textarea>

      <div
        class="user-icon-upload__svg-footer"
      >
        <span>
          Cole o código completo do SVG.
        </span>

        ${F.svgText.trim()?`
              <span
                class="user-icon-upload__svg-status"
              >
                SVG informado
              </span>
            `:``}

      </div>

    </div>
  `}function nn(){if(!F.modalOpen)return``;let e=F.editing!==null,t=e?F.assets.find(e=>e.name===F.editing):null,n=e?`Substituir ícone`:`Adicionar ícone`,r=e?`Substitua o arquivo do ícone "${F.editing}".`:`Escolha como deseja adicionar o seu ícone.`;return`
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
              ${g(n)}
            </h2>

            <p>
              ${g(r)}
            </p>

          </div>

          <button
            type="button"
            class="user-asset-modal__close"
            data-action="close-modal"
            aria-label="Fechar"
          >
            ${R(`close`)}
          </button>

        </div>

        ${e&&t?`
              <div
                class="user-asset-modal__current"
              >

                <div
                  class="user-asset-modal__current-preview"
                >
                  ${Yt(t)}
                </div>

                <div>

                  <strong>
                    ${g(t.name)}
                  </strong>

                  <span>
                    ${g(Bt(t))}
                  </span>

                </div>

              </div>
            `:``}

        <form
          class="user-asset-form"
          data-form="icon"
        >

          ${e?``:`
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
                    value="${g(F.selectedFile?Kt(F.selectedFile.name):`icon`)}"
                  >

                  <small>
                    Use letras, números,
                    hífen e sublinhado.
                  </small>

                </div>
              `}

          <div
            class="user-icon-upload"
          >

            ${e?``:`
                  <div
                    class="user-icon-upload__methods"
                    role="tablist"
                    aria-label="Método de envio"
                  >

                    <button
                      type="button"
                      class="
                        user-icon-upload__method
                        ${F.uploadMethod===`file`?`is-active`:``}
                      "
                      data-action="method-file"
                      role="tab"
                      aria-selected="${F.uploadMethod===`file`}"
                    >

                      ${R(`file`)}

                      <span>
                        Arquivo
                      </span>

                    </button>

                    <button
                      type="button"
                      class="
                        user-icon-upload__method
                        ${F.uploadMethod===`svg`?`is-active`:``}
                      "
                      data-action="method-svg"
                      role="tab"
                      aria-selected="${F.uploadMethod===`svg`}"
                    >

                      ${R(`code`)}

                      <span>
                        Colar SVG
                      </span>

                    </button>

                  </div>
                `}

            ${F.uploadMethod===`file`?en():tn()}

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
              ${e?`Substituir`:`Adicionar ícone`}
            </button>

          </div>

        </form>

      </div>

    </div>
  `}function z(){let e=document.querySelector(`[data-dashboard-view="icons"]`);e&&(e.innerHTML=`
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
          ${R(`upload`)}

          <span>
            Adicionar ícone
          </span>
        </button>

      </header>

      <div
        class="user-assets-content"
        data-icons-list
      >
        ${Qt()}
      </div>

      ${nn()}

    </section>
  `)}function rn(){F.editing=null,F.modalOpen=!0,L(),z(),requestAnimationFrame(()=>{document.querySelector(`#user-icon-name`)?.focus()})}function an(e){e&&F.assets.some(t=>t.name===e)&&(F.editing=e,F.modalOpen=!0,L(),z(),requestAnimationFrame(()=>{document.querySelector(`#user-icon-file`)?.focus()}))}function on(){F.uploading||(F.editing=null,F.modalOpen=!1,L(),z())}function sn(e,t){let n=e.querySelector(`[data-form-error]`);n&&(n.textContent=t||``,n.hidden=!t)}function cn(e,t=null){if(e){if(!Gt(e))t&&sn(t,`Selecione um arquivo SVG ou GIF.`);else{if(F.selectedFile=e,F.uploadMethod===`file`){let n=t?.elements?.name;n&&!n.value.trim()&&(n.value=Kt(e.name))}z(),requestAnimationFrame(()=>{let e=document.querySelector(`[data-form="icon"]`);e&&sn(e,``)})}}}async function ln(e){let t=e.elements.name?.value?.trim()||``;if(!t)throw Error(`Informe o nome do ícone.`);let n=Jt();if(!n)throw Error(`Selecione um arquivo ou cole um SVG.`);if(!Gt(n))throw Error(`O arquivo precisa ser SVG ou GIF.`);let r=new FormData;r.append(`name`,t),r.append(`file`,n),await I(`/api/user/assets/icons`,{method:`POST`,body:r})}async function un(e,t){let n=Jt();if(!n)throw Error(`Selecione o novo arquivo SVG ou GIF.`);if(!Gt(n))throw Error(`O arquivo precisa ser SVG ou GIF.`);let r=new FormData;r.append(`file`,n),await I(`/api/user/assets/icons/${encodeURIComponent(e)}`,{method:`PUT`,body:r})}async function dn(e){if(window.confirm(`Deseja realmente excluir o ícone "${e}"?`))try{await I(`/api/user/assets/icons/${encodeURIComponent(e)}`,{method:`DELETE`}),await Nt(),z()}catch(e){window.alert(e?.message||`Não foi possível excluir o ícone.`)}}async function fn(e){if(F.uploading)return;F.uploading=!0,sn(e,``);let t=e.querySelector(`.user-asset-form__submit`);t&&(t.disabled=!0,t.textContent=F.editing===null?`Adicionando...`:`Substituindo...`);try{F.editing===null?await ln(e):await un(F.editing,e),await Nt(),F.editing=null,F.modalOpen=!1,L(),z()}catch(t){sn(e,t?.message||`Não foi possível salvar o ícone.`)}finally{F.uploading=!1}}function pn(){document.querySelector(`#user-icon-file`)?.click()}function mn(e){let t=e.target.closest(`#user-icon-file`);if(!t)return;let n=t.files?.[0];n&&cn(n,t.closest(`[data-form="icon"]`))}function hn(e){let t=e.target.closest(`[data-dropzone]`);t&&(e.preventDefault(),F.dragActive||(F.dragActive=!0,t.classList.add(`is-dragging`)))}function gn(e){let t=e.target.closest(`[data-dropzone]`);if(!t)return;let n=e.relatedTarget;n&&t.contains(n)||(F.dragActive=!1,t.classList.remove(`is-dragging`))}function _n(e){let t=e.target.closest(`[data-dropzone]`);if(!t)return;e.preventDefault(),F.dragActive=!1;let n=e.dataTransfer?.files?.[0];n&&cn(n,t.closest(`[data-form="icon"]`))}function vn(e){let t=e.target.closest(`[data-svg-input]`);t&&(F.svgText=t.value)}function yn(e){let t=e.target.closest(`[data-action]`);if(!t)return;let n=t.dataset.action;if(n===`open-upload`)rn();else if(n===`close-modal`)on();else if(n===`choose-file`)pn();else if(n===`remove-file`)F.selectedFile=null,z();else if(n===`method-file`)F.uploadMethod=`file`,z();else if(n===`method-svg`)F.uploadMethod=`svg`,z(),requestAnimationFrame(()=>{document.querySelector(`[data-svg-input]`)?.focus()});else if(n===`edit`){let e=t.dataset.name;e&&an(e)}else if(n===`delete`){let e=t.dataset.name;e&&dn(e)}}function bn(e){let t=e.target.closest(`[data-form="icon"]`);t&&(e.preventDefault(),fn(t))}function xn(e){e.key===`Escape`&&F.modalOpen&&on()}async function Sn(){if(F.initialized||(F.initialized=!0,document.addEventListener(`click`,yn),document.addEventListener(`submit`,bn),document.addEventListener(`keydown`,xn),document.addEventListener(`change`,mn),document.addEventListener(`input`,vn),document.addEventListener(`dragover`,hn),document.addEventListener(`dragleave`,gn),document.addEventListener(`drop`,_n)),document.querySelector(`[data-dashboard-view="icons"]`)){F.loading=!0,z();try{await Nt()}catch(e){F.assets=[],console.error(`[NEXO USER] Erro ao carregar ícones:`,e)}finally{F.loading=!1,z()}}}var Cn=0x6400000,B={video:{label:`Vídeos`,singular:`vídeo`,accept:[`video/mp4`,`video/webm`,`video/ogg`,`video/quicktime`],extensions:[`.mp4`,`.webm`,`.ogg`,`.ogv`,`.mov`]},audio:{label:`Áudios`,singular:`áudio`,accept:[`audio/mpeg`,`audio/mp3`,`audio/wav`,`audio/ogg`,`audio/webm`,`audio/mp4`,`audio/aac`,`audio/flac`],extensions:[`.mp3`,`.wav`,`.ogg`,`.oga`,`.webm`,`.m4a`,`.aac`,`.flac`]}},V={assets:[],modal:{open:!1,mode:`create`,type:`video`,name:``,asset:null,file:null,source:`file`,loading:!1,error:``},loading:!1,error:``};function wn(e){return e===`audio`?`audio`:`video`}function Tn(e){return e&&(e.type===`audio`||e.mediaType===`audio`)?`audio`:`video`}function En(e=``){let t=String(e).toLowerCase(),n=t.lastIndexOf(`.`);return n===-1?``:t.slice(n)}function Dn(e){let t=Number(e);return!Number.isFinite(t)||t<=0?`0 B`:t<1024?`${t} B`:t<1048576?`${(t/1024).toFixed(1)} KB`:t<0x40000000?`${(t/1048576).toFixed(1)} MB`:`${(t/0x40000000).toFixed(1)} GB`}function On(e){return e?.name||e?.filename||e?.file||``}function kn(e){return e?.url||e?.src||e?.path||``}function An(e){return e?.size||e?.bytes||0}function jn(e){return B[e]?.singular||`mídia`}function Mn(e,t){if(!e)return!1;let n=B[t];if(!n)return!1;let r=String(e.type||``).toLowerCase(),i=En(e.name);return n.accept.includes(r)||n.extensions.includes(i)}function Nn(e,t){return e?Mn(e,t)?e.size>Cn?`O arquivo não pode ultrapassar 100 MB.`:``:`O arquivo selecionado não é um ${jn(t)} válido.`:`Selecione um arquivo.`}function Pn(e){let t=B[e];return t?[...t.accept,...t.extensions].join(`,`):``}function Fn(e){return e===`audio`?`♫`:`▶`}async function In(){V.loading=!0,V.error=``,H();try{let e=await rt(`media`);V.assets=(Array.isArray(e)?e:Array.isArray(e?.assets)?e.assets:[]).map(e=>({...e,type:Tn(e)}))}catch(e){console.error(`Erro ao carregar mídias:`,e),V.error=e?.message||`Não foi possível carregar as mídias.`}finally{V.loading=!1,H()}}function Ln(e){return V.assets.filter(t=>Tn(t)===e)}function Rn(e){let t=kn(e);return t?`

    <video
      class="user-media-card__video"
      src="${g(t)}"
      controls
      preload="metadata"
    ></video>

  `:`

      <div
        class="user-media-card__placeholder"
      >

        <span aria-hidden="true">
          ▶
        </span>

      </div>

    `}function zn(e){let t=kn(e);return t?`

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
        src="${g(t)}"
        controls
        preload="metadata"
      ></audio>

    </div>

  `:`

      <div
        class="user-media-card__placeholder"
      >

        <span aria-hidden="true">
          ♫
        </span>

      </div>

    `}function Bn(e){let t=Tn(e),n=On(e),r=An(e),i=En(n);return`

    <article
      class="user-media-card"
      data-media-card
      data-media-type="${g(t)}"
    >

      <div
        class="user-media-card__preview"
      >

        ${t===`audio`?zn(e):Rn(e)}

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
              ${g(n)}
            </strong>

            <span
              class="user-media-card__type"
            >
              ${g(i||t)}
            </span>

          </div>

          <button
            type="button"
            class="user-media-card__menu"
            data-action="media-menu"
            data-name="${g(n)}"
            aria-label="Mais opções"
          >
            ⋮
          </button>

        </div>

        <div
          class="user-media-card__meta"
        >

          <span>
            ${g(jn(t))}
          </span>

          ${r?`

                <span
                  aria-hidden="true"
                >
                  •
                </span>

                <span>
                  ${Dn(r)}
                </span>

              `:``}

        </div>

        <div
          class="user-media-card__actions"
        >

          <button
            type="button"
            class="user-media-card__button"
            data-action="replace-media"
            data-type="${g(t)}"
            data-name="${g(n)}"
          >
            Substituir
          </button>

          <button
            type="button"
            class="user-media-card__button
                   user-media-card__button--danger"
            data-action="delete-media"
            data-type="${g(t)}"
            data-name="${g(n)}"
          >
            Excluir
          </button>

        </div>

      </div>

    </article>

  `}function Vn(e){let t=Ln(e),n=B[e];return`

    <section
      class="user-media-section"
      data-media-section="${g(e)}"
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
            ${Fn(e)}
          </span>

          <div>

            <h2
              class="user-media-section__title"
            >
              ${g(n.label)}
            </h2>

            <p
              class="user-media-section__description"
            >

              ${e===`video`?`Gerencie os vídeos utilizados no seu Nexo.`:`Gerencie os áudios utilizados no seu Nexo.`}

            </p>

          </div>

        </div>

        <button
          type="button"
          class="user-media-section__add"
          data-action="add-media"
          data-type="${g(e)}"
        >

          <span aria-hidden="true">
            +
          </span>

          Adicionar
          ${g(n.singular)}

        </button>

      </header>

      ${t.length?`

            <div
              class="user-media-grid"
            >

              ${t.map(Bn).join(``)}

            </div>

          `:`

            <div
              class="user-media-empty"
            >

              <div
                class="user-media-empty__icon"
                aria-hidden="true"
              >
                ${Fn(e)}
              </div>

              <h3>

                Nenhum
                ${g(n.singular)}

              </h3>

              <p>

                Adicione seu primeiro
                ${g(n.singular)}
                para utilizá-lo no Nexo.

              </p>

            </div>

          `}

    </section>

  `}function Hn(){let e=V.modal.file;return e?`

    <div
      class="user-media-upload__file"
    >

      <div
        class="user-media-upload__file-icon"
        aria-hidden="true"
      >

        ${V.modal.type===`audio`?`♫`:`▶`}

      </div>

      <div
        class="user-media-upload__file-info"
      >

        <strong>
          ${g(e.name)}
        </strong>

        <span>
          ${Dn(e.size)}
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

  `:``}function Un(){let e=V.modal.type,t=B[e];return`

    <div class="user-media-upload">

      <div
        class="
          user-media-dropzone
          ${V.modal.file?`user-media-dropzone--selected`:``}
        "
        data-media-dropzone
        data-type="${g(e)}"
        role="button"
        tabindex="0"
      >

        <div
          class="user-media-dropzone__icon"
          aria-hidden="true"
        >
          ${e===`audio`?`♫`:`▶`}
        </div>

        <strong
          class="user-media-dropzone__title"
        >

          Arraste e solte seu
          ${g(t.singular)}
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

          ${t.extensions.join(`, `)}

          · máximo 100 MB

        </span>

        <input
          type="file"
          class="user-media-dropzone__input"
          data-media-file-input
          accept="${g(Pn(e))}"
        />

      </div>

      ${Hn()}

    </div>

  `}function Wn(){if(!V.modal.open)return``;let e=B[V.modal.type],t=V.modal.mode===`edit`;return`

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

              ${t?`Substituir mídia`:`Nova mídia`}

            </span>

            <h2
              id="user-media-modal-title"
              class="user-media-modal__title"
            >

              ${t?`Atualizar`:`Adicionar`}

              ${g(e.singular)}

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

          ${t?`

                <div
                  class="user-media-current"
                >

                  <span
                    class="user-media-current__label"
                  >
                    Arquivo atual
                  </span>

                  <strong>
                    ${g(On(V.modal.asset))}
                  </strong>

                </div>

              `:`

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
                    value="${g(V.modal.name)}"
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

              `}

          ${Un()}

          ${V.modal.error?`

                <div
                  class="user-media-form__error"
                  role="alert"
                >

                  ${g(V.modal.error)}

                </div>

              `:``}

          <footer
            class="user-media-form__actions"
          >

            <button
              type="button"
              class="user-media-form__cancel"
              data-action="close-media-modal"
              ${V.modal.loading?`disabled`:``}
            >
              Cancelar
            </button>

            <button
              type="submit"
              class="user-media-form__submit"
              ${V.modal.loading?`disabled`:``}
            >

              ${V.modal.loading?`Enviando...`:t?`Substituir mídia`:`Adicionar mídia`}

            </button>

          </footer>

        </form>

      </div>

    </div>

  `}function H(){let e=document.querySelector(`[data-dashboard-view="media"]`);e&&(V.loading?_(e,`

        <div
          class="user-media-loading"
        >
          Carregando mídias...
        </div>

      `):V.error?_(e,`

        <div
          class="user-media-error"
        >

          <strong>
            Não foi possível carregar as mídias.
          </strong>

          <p>
            ${g(V.error)}
          </p>

          <button
            type="button"
            data-action="reload-media"
          >
            Tentar novamente
          </button>

        </div>

      `):_(e,`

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

          ${Vn(`video`)}

          ${Vn(`audio`)}

        </div>

      </div>

      ${Wn()}

    `))}function Gn(e){V.modal={open:!0,mode:`create`,type:wn(e),name:``,asset:null,file:null,source:`file`,loading:!1,error:``},H(),requestAnimationFrame(()=>{document.querySelector(`.user-media-field__input`)?.focus()})}function Kn(e,t){let n=V.assets.find(n=>Tn(n)===e&&On(n)===t);n&&(V.modal={open:!0,mode:`edit`,type:wn(e),name:t,asset:n,file:null,source:`file`,loading:!1,error:``},H())}function qn(){V.modal.loading||Jn()}function Jn(){V.modal={open:!1,mode:`create`,type:`video`,name:``,asset:null,file:null,source:`file`,loading:!1,error:``},H()}function Yn(e,t){let n=Nn(e,t);n?(V.modal.error=n,V.modal.file=null,H()):(V.modal.file=e,V.modal.source=`file`,V.modal.error=``,H())}function Xn(){V.modal.file=null,V.modal.error=``,H()}function Zn(e){return V.modal.file?V.modal.file:e.querySelector(`[data-media-file-input]`)?.files?.[0]||null}async function Qn(e){V.modal.loading=!0,V.modal.error=``,H();try{let t=V.modal.type,n=Zn(e),r=Nn(n,t);if(r)throw Error(r);if(V.modal.mode===`create`){let t=e.elements.name?.value?.trim()||``;if(!t)throw Error(`O nome da mídia é obrigatório.`);await it(`media`,n,t)}else await at(`media`,V.modal.asset.name,n);V.modal.loading=!1,Jn(),await In()}catch(e){V.modal.loading=!1,V.modal.error=e?.message||`Não foi possível salvar a mídia.`,H()}}async function $n(e,t){let n=jn(e);if(window.confirm(`Deseja realmente excluir este ${n}?\n\n${t}`))try{await ot(`media`,t),await In()}catch(e){window.alert(e?.message||`Não foi possível excluir a mídia.`)}}function er(e){let t=e.target.closest(`[data-action]`);if(!t)return;let n=t.dataset.action;n===`add-media`?Gn(t.dataset.type):n===`replace-media`?Kn(t.dataset.type,t.dataset.name):n===`delete-media`?$n(t.dataset.type,t.dataset.name):n===`choose-media-file`?(e.preventDefault(),document.querySelector(`[data-media-file-input]`)?.click()):n===`clear-media-file`?Xn():n===`close-media-modal`?qn():n===`reload-media`&&In()}function tr(e){let t=e.target.closest(`[data-media-file-input]`);if(!t)return;let n=t.files?.[0];n&&Yn(n,V.modal.type)}function nr(e){let t=e.target.closest(`[data-media-dropzone]`);t&&(e.preventDefault(),t.classList.add(`user-media-dropzone--dragging`))}function rr(e){let t=e.target.closest(`[data-media-dropzone]`);t&&(e.relatedTarget&&t.contains(e.relatedTarget)||t.classList.remove(`user-media-dropzone--dragging`))}function ir(e){let t=e.target.closest(`[data-media-dropzone]`);if(!t)return;e.preventDefault(),t.classList.remove(`user-media-dropzone--dragging`);let n=e.dataTransfer?.files?.[0];n&&Yn(n,wn(t.dataset.type))}function ar(e){let t=e.target.closest(`[data-media-form]`);t&&(e.preventDefault(),Qn(t))}function or(e){e.key===`Escape`&&V.modal.open&&qn()}async function sr(){H(),await In()}document.addEventListener(`click`,er),document.addEventListener(`change`,tr),document.addEventListener(`dragover`,nr),document.addEventListener(`dragleave`,rr),document.addEventListener(`drop`,ir),document.addEventListener(`submit`,ar),document.addEventListener(`keydown`,or);var cr=[{group:`content`,label:`Conteúdo`,items:[{id:`overview`,label:`Visão geral`,icon:`⌂`},{id:`links`,label:`Links`,icon:`↗`},{id:`pages`,label:`Páginas`,icon:`▤`}]},{group:`resources`,label:`Recursos`,items:[{id:`assets-icons`,label:`Ícones`,icon:`◇`},{id:`assets-images`,label:`Imagens`,icon:`▧`},{id:`assets-media`,label:`Mídias`,icon:`▶`}]},{group:`appearance`,label:`Aparência`,items:[{id:`appearance-profile`,label:`Perfil`,icon:`◉`},{id:`appearance-header`,label:`Header`,icon:`▣`},{id:`appearance-menu`,label:`Menu`,icon:`☰`},{id:`appearance-home`,label:`Home`,icon:`⌂`},{id:`appearance-background`,label:`Fundo`,icon:`◒`},{id:`appearance-footer`,label:`Footer`,icon:`▤`}]},{group:`settings`,label:`Configurações`,items:[{id:`settings-general`,label:`Geral`,icon:`⚙`}]}];function lr(e){let t=typeof e==`string`?e:``,n={home:`overview`,profile:`overview`,appearance:`appearance-home`,settings:`settings-general`}[t]||t;return[`overview`,`links`,`pages`,`assets-icons`,`assets-images`,`assets-media`,`appearance-profile`,`appearance-header`,`appearance-menu`,`appearance-home`,`appearance-background`,`appearance-footer`,`settings-general`].includes(n)?n:`overview`}function ur(e){for(let t of cr){let n=t.items.find(t=>t.id===e);if(n)return n}return null}function dr(e){for(let t of cr)if(t.items.some(t=>t.id===e))return t;return null}function fr(){let e=W?.profile?.username||G?.username||U?.username||``;return typeof e==`string`?e.replace(/^@+/,``):``}var U=null,W=null,G=null,K=[],pr=null,q=`overview`,J={onLogout:null,onSectionChange:null,onOverviewChanged:null,onProfileChanged:null,onLinksChanged:null,onAppearanceChanged:null},Y={profileName:null,profileUsername:null,profileAvatar:null,publicLink:null,mobilePublic:null};function mr(){let e=W?.profile?.name||G?.name||U?.name||`Usuário`,t=W?.profile?.username||G?.username||U?.username||``,n=typeof t==`string`?t.replace(/^@+/,``):``,r=G?.image||``;if(Y.profileName&&(Y.profileName.textContent=e),Y.profileUsername&&(Y.profileUsername.textContent=t?`@${n}`:``),Y.profileAvatar){if(r)Y.profileAvatar.innerHTML=`

        <img
          src="${g(r)}"
          alt=""
        >

      `;else{let t=typeof e==`string`&&e.trim()?e.trim().charAt(0).toUpperCase():`?`;Y.profileAvatar.textContent=t}}let i=!!n;Y.publicLink&&(i?(Y.publicLink.href=`/@${encodeURIComponent(n)}`,Y.publicLink.hidden=!1):(Y.publicLink.href=`#`,Y.publicLink.hidden=!0)),Y.mobilePublic&&(i?(Y.mobilePublic.disabled=!1,Y.mobilePublic.hidden=!1):(Y.mobilePublic.disabled=!0,Y.mobilePublic.hidden=!0))}function hr(){return`

    <nav
      class="user-dashboard__nav"
      data-role="dashboard-navigation"
      aria-label="Navegação do dashboard"
    >

      ${cr.map(e=>`

          <section
            class="user-dashboard__nav-group"
            data-navigation-group="${g(e.group)}"
          >

            <div
              class="user-dashboard__nav-group-title"
            >
              ${g(e.label)}
            </div>

            <div
              class="user-dashboard__nav-group-items"
            >

              ${e.items.map(e=>`

                    <button
                      type="button"
                      class="user-dashboard__nav-item"
                      data-section="${g(e.id)}"
                    >

                      <span
                        class="user-dashboard__nav-icon"
                        aria-hidden="true"
                      >
                        ${g(e.icon)}
                      </span>

                      <span>
                        ${g(e.label)}
                      </span>

                    </button>

                  `).join(``)}

            </div>

          </section>

        `).join(``)}

    </nav>

  `}function gr(){return`

    <div class="user-dashboard">

      <aside
        class="user-dashboard__sidebar"
        data-role="dashboard-sidebar"
      >

        <div class="user-dashboard__brand">

          <span
            class="user-dashboard__brand-name"
          >
            NEXO
          </span>

        </div>

        <div class="user-dashboard__profile">

          <div
            class="user-dashboard__profile-avatar"
            data-role="profile-avatar"
          ></div>

          <div class="user-dashboard__profile-info">

            <div
              class="user-dashboard__profile-name"
              data-role="profile-name"
            ></div>

            <div
              class="user-dashboard__profile-username"
              data-role="profile-username"
            ></div>

          </div>

        </div>

        ${hr()}

        <div class="user-dashboard__sidebar-footer">

          <a
            class="user-dashboard__public-link"
            data-role="public-link"
            href="#"
            target="_blank"
            rel="noopener noreferrer"
            hidden
          >
            Ver meu Nexo
          </a>

          <button
            type="button"
            class="user-dashboard__logout"
            data-action="logout"
          >
            Sair
          </button>

        </div>

      </aside>

      <div
        class="user-dashboard__mobile-overlay"
        data-role="mobile-overlay"
        hidden
      ></div>

      <header
        class="user-dashboard__mobile-header"
        data-role="mobile-header"
      >

        <button
          type="button"
          class="user-dashboard__mobile-menu"
          data-action="toggle-sidebar"
          aria-label="Abrir menu"
        >
          ☰
        </button>

        <span
          class="user-dashboard__mobile-title"
        >
          NEXO
        </span>

        <button
          type="button"
          class="user-dashboard__mobile-public"
          data-action="open-public"
          hidden
        >
          Ver
        </button>

      </header>

      <main class="user-dashboard__main">

        <div
          class="user-dashboard__content"
          data-role="dashboard-content"
        ></div>

      </main>

    </div>

  `}function _r(){document.querySelectorAll(`[data-role="dashboard-navigation"] [data-section]`).forEach(e=>{let t=e.dataset.section;e.classList.toggle(`is-active`,t===q)})}function X(e){let t=document.querySelector(`[data-role="dashboard-sidebar"]`),n=document.querySelector(`[data-role="mobile-overlay"]`);t&&n&&(t.classList.toggle(`is-open`,!!e),n.hidden=!e)}function vr(e){let t=ur(e)?.label||`Aparência`;return`

    <section class="user-panel">

      <div class="user-panel__header">

        <h2 class="user-panel__title">
          ${g(t)}
        </h2>

        <p class="user-panel__description">
          Personalize a aparência do seu Nexo.
        </p>

      </div>

      <div class="user-panel__body">

        <div class="user-panel__message">

          O editor específico de
          ${g(t)}
          será conectado nesta etapa da construção
          do novo sistema de aparência.

        </div>

      </div>

    </section>

  `}function yr(e){let t=ur(e)?.label||`Recursos`;return`

    <section class="user-panel">

      <div class="user-panel__header">

        <h2 class="user-panel__title">
          ${g(t)}
        </h2>

        <p class="user-panel__description">
          Gerencie os recursos utilizados
          no seu Nexo.
        </p>

      </div>

      <div class="user-panel__body">

        <div class="user-panel__message">

          O gerenciamento de
          ${g(t.toLowerCase())}
          será conectado nesta etapa.

        </div>

      </div>

    </section>

  `}async function br(){let e=document.querySelector(`[data-role="dashboard-content"]`);if(!e)return;let t=dr(q),n=ur(q);try{if(q===`overview`){await xe(e,{user:U,overview:W,profile:G,links:K,onOverviewChanged:async e=>{W=e||null,e?.profile&&(G=e.profile),e?.user?U={...U||{},...e.user}:e?.profile&&(U={...U||{},name:e.profile.name||U?.name,username:e.profile.username||U?.username}),mr(),typeof J.onOverviewChanged==`function`&&await J.onOverviewChanged(e)}});return}if(q===`links`){await Se(e,{user:U,profile:G,links:K,appearance:pr,onLinksChanged:async e=>{K=Array.isArray(e)?e:[],typeof J.onLinksChanged==`function`&&await J.onLinksChanged(K)}});return}if(q===`pages`){await Ie(e,{onPagesChanged:async()=>{}});return}if(q===`assets-icons`){_(e,`

          <div
            data-dashboard-view="icons"
          ></div>

        `),await Sn();return}if(q===`assets-images`){Mt(e);return}if(q===`assets-media`){_(e,`

          <div
            data-dashboard-view="media"
          ></div>

        `),await sr();return}if(q.startsWith(`assets-`)){_(e,yr(q));return}if(q===`appearance-background`){await Ze(e,{onSaved:async e=>{pr=e,typeof J.onAppearanceChanged==`function`&&await J.onAppearanceChanged(e)}});return}if(q.startsWith(`appearance-`)){_(e,vr(q));return}if(q===`settings-general`){await Le(e,{user:U,profile:G,links:K,appearance:pr});return}_(e,`

        <section
          class="user-dashboard__empty"
        >

          <div
            class="user-dashboard__empty-title"
          >
            Seção não encontrada
          </div>

          <div
            class="user-dashboard__empty-description"
          >

            Não foi possível carregar
            ${g(n?.label||t?.label||q)}.

          </div>

        </section>

      `)}catch(t){console.error(`Erro ao renderizar seção do dashboard:`,t),_(e,`

        <section class="user-panel">

          <div
            class="user-panel__header"
          >

            <h2 class="user-panel__title">
              Não foi possível carregar
            </h2>

          </div>

          <div
            class="user-panel__body"
          >

            <div
              class="user-panel__message
                     user-panel__message--error"
            >

              Ocorreu um erro ao carregar
              esta seção.

            </div>

          </div>

        </section>

      `)}}function xr(){document.querySelector(`[data-role="dashboard-navigation"]`)?.addEventListener(`click`,async e=>{let t=e.target.closest(`[data-section]`);if(!t)return;let n=lr(t.dataset.section);n===q?X(!1):(q=n,me(q),_r(),X(!1),typeof J.onSectionChange==`function`&&await J.onSectionChange(q),await br())}),document.querySelector(`[data-action="logout"]`)?.addEventListener(`click`,async()=>{typeof J.onLogout==`function`&&await J.onLogout()}),document.querySelector(`[data-action="toggle-sidebar"]`)?.addEventListener(`click`,()=>{X(!document.querySelector(`[data-role="dashboard-sidebar"]`)?.classList.contains(`is-open`))}),document.querySelector(`[data-role="mobile-overlay"]`)?.addEventListener(`click`,()=>{X(!1)}),document.querySelector(`[data-action="open-public"]`)?.addEventListener(`click`,()=>{let e=fr();e&&window.open(`/@${encodeURIComponent(e)}`,`_blank`,`noopener,noreferrer`)})}async function Sr(e,{user:t,overview:n,profile:r,links:i,appearance:a,section:o=`overview`,onLogout:s,onSectionChange:c,onOverviewChanged:l,onProfileChanged:u,onLinksChanged:d,onAppearanceChanged:f}={}){return U=t||null,W=n||null,G=r||null,K=Array.isArray(i)?i:[],pr=a||null,q=lr(o),J={onLogout:s,onSectionChange:c,onOverviewChanged:l,onProfileChanged:u,onLinksChanged:d,onAppearanceChanged:f},_(e,gr()),Y={profileName:e.querySelector(`[data-role="profile-name"]`),profileUsername:e.querySelector(`[data-role="profile-username"]`),profileAvatar:e.querySelector(`[data-role="profile-avatar"]`),publicLink:e.querySelector(`[data-role="public-link"]`),mobilePublic:e.querySelector(`[data-action="open-public"]`)},mr(),_r(),xr(),me(q),await br(),e}var Z=document.querySelector(`#app`);if(!Z)throw Error(`Elemento #app não encontrado.`);function Cr(){let e=window.location.pathname;return e===`/user/register`?`register`:e===`/user/login`?`login`:`welcome`}function wr(e,{replace:t=!1}={}){let n=t?`replaceState`:`pushState`;window.history[n]({},``,e)}async function Tr(){try{let e=await i(),t=e?.user||e?.data||(e?.authenticated?e:null);return t?(x(t),t):null}catch{return null}}async function Er(){let[e,t,n,r]=await Promise.all([d(),l(),ee(),re()]),i=e?.overview||e?.data||e||null,a=t?.profile||t?.data||t||null,o=Array.isArray(n?.links)?n.links:Array.isArray(n?.data)?n.data:Array.isArray(n)?n:[],s=r?.appearance||r?.data||r||null;return he(i),ge(a),_e(o),ve(s),{overview:i,profile:a,links:o,appearance:s}}function Dr(){y(),b(null),pe(`welcome`),wr(`/user`,{replace:!0}),ae(Z,{onRegister:()=>{Or()},onLogin:()=>{Q()}})}function Or(){y(),b(null),pe(`register`),wr(`/user/register`),oe(Z,{onBack:()=>{Dr()},onSuccess:async e=>{let t=e?.user||e?.data||null;t&&x(t),await $()}})}function Q(){y(),b(null),pe(`login`),wr(`/user/login`),se(Z,{onBack:()=>{Dr()},onSuccess:async e=>{let t=e?.user||e?.data||null;t&&x(t),await $()}})}async function $(e=`home`){de(!0),y(),b(null);try{let t=le(),n=t.user;if(n||=await Tr(),!n){ue(),Q();return}t=le();let r=t.overview,i=t.profile,a=t.links,o=t.appearance;if(!r||!i||!o){let e=await Er();r=e.overview,i=e.profile,a=e.links,o=e.appearance}pe(`dashboard`),wr(`/user`),await Sr(Z,{user:n,overview:r,profile:i,links:a,appearance:o,section:e,onLogout:async()=>{await kr()},onSectionChange:e=>e,onOverviewChanged:async e=>{he(e);let t=le(),n=e?.user||null,r=e?.profile||null;x({...t.user||{},...n||{},...r?{name:r?.name||t.user?.name,username:r?.username||t.user?.username}:{}}),r&&ge(r)},onProfileChanged:async e=>{ge(e);let t=le();x({...t.user||{},name:e?.name||t.user?.name,username:e?.username||t.user?.username})},onLinksChanged:async e=>{_e(e)},onAppearanceChanged:async e=>{ve(e)}}),e===`icons`&&await Sn()}catch(t){fe(t),_(Z,`
        <main class="user-error">
          <section class="user-error__content">

            <span class="user-error__eyebrow">
              Nexo
            </span>

            <h1 class="user-error__title">
              Não foi possível carregar o painel.
            </h1>

            <p class="user-error__description">
              ${t?.message||`Ocorreu um erro inesperado.`}
            </p>

            <div class="user-error__actions">

              <button
                type="button"
                class="user-button user-button--primary"
                data-action="retry"
              >
                Tentar novamente
              </button>

              <button
                type="button"
                class="user-button user-button--secondary"
                data-action="login"
              >
                Voltar para o login
              </button>

            </div>

          </section>
        </main>
      `),Z.querySelector(`[data-action="retry"]`)?.addEventListener(`click`,()=>{$(e)}),Z.querySelector(`[data-action="login"]`)?.addEventListener(`click`,()=>{Q()})}finally{de(!1)}}async function kr(){try{let{logoutUser:e}=await t(async()=>{let{logoutUser:e}=await Promise.resolve().then(()=>n);return{logoutUser:e}},void 0);await e()}catch{}ue(),Q()}async function Ar(){let e=Cr();await Tr()?await $():e===`register`?Or():e===`login`?Q():Dr()}window.addEventListener(`popstate`,async()=>{if(await Tr()){await $();return}let e=Cr();e===`register`?Or():e===`login`?Q():Dr()}),Ar();
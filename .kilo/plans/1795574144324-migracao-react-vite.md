# Plano: Migração do frontend para React + Vite (mantendo Express)

## Objetivo
Substituir o frontend vanilla JS (`client/main.js` + `src/modules/lib`, `core`, `router`) por uma aplicação **React + Vite + TypeScript**, mantendo o **Express** como servidor (API, arquivos estáticos, pseudo-SSR de meta tags e fallback multi-tenant `/@:usuario`).

## Contexto atual (verificado no código)
- `server.js` (Express) serve: `/`, `/@:username`, `/@:username/constant/*`, `/client`, `/src`, `/app/cms`, `/app/user`, rotas de auth/CMS e `/global.css`.
- `client/index.html` é o template central; `client/main.js` bootstrapa o SPA vanilla.
- Cada cliente tem `client/@<usuario>/index.json` com meta, config, assets, navbar, pages, profile, etc.
- `server.js` faz pseudo-SSR: lê `index.json`, injeta meta tags no HTML via `renderPublicMetadata` (`src/cms/seo.js`).
- Rotas de API do CMS em `src/cms/routes/*` (auth, config, icons, images, media, models, pages, links, user).
- `vercel.json` atual serve tudo como estático com fallback `/index.html`.

## Decisões de design
1. **Monorepo único:** o app React vive em `client/` (Vite), o Express continua na raiz (`server.js`). Não há separação de repositórios.
2. **Express continua como servidor único** em dev (`node server.js`) e como referência para produção. O build do Vite gera estáticos em `client/dist`.
3. **Rota `/@:username`**: Express continua servindo o `index.html` do Vite (SPA fallback), injetando meta tags (title, og, twitter) lendo `index.json` — preservando SEO igual ao pseudo-SSR atual.
4. **Rotas internas do perfil** (`/@:usuario/home`, `about`, etc.): React Router (BrowserRouter) no frontend, com base em `/@{username}`. O Express faz fallback para o `index.html` do Vite em qualquer rota que não corresponda a arquivo/estático/API.
5. **Frontend consome** `/{username}/index.json` via fetch no montagem, igual ao atual `loadClientConfig()`.
6. **TypeScript** no Vite app para profissionalizar (tipagem de config, assets, páginas).
7. **React Router v6** para navegação SPA dentro de cada perfil.
8. **CSS:** manter `global.css` importado pelo Vite; pode adicionar Tailwind opcionalmente (deixado como opção de baixo custo, não obrigatória no plano).
9. **CMS e User apps** (`app/cms`, `app/user`) continuam servidos pelo Express como estão, sem reescrita neste escopo.
10. **Vercel:** `vercel.json` ajustado para publicar `client/dist` como estático e manter fallback SPA; rotas de API do Express precisariam de serverless functions se houver deploy no Vercel (notado como fora de escopo imediato, foco no dev local com Express).

## Tarefas (ordem de execução)

### 1. Preparar o app Vite + React
- Criar `client/package.json` (vite, react, react-dom, react-router-dom, typescript, @types/*)
- Criar `client/vite.config.ts`, `client/tsconfig.json`, `client/index.html` (entry do Vite)
- Mover `client/global.css` para `client/src/styles/global.css` (ou manter raiz e importar no Vite)
- Criar `client/src/main.tsx`, `client/src/App.tsx`

### 2. Router e estrutura de rotas multi-tenant
- `client/src/router.tsx`: BrowserRouter com rotas:
  - `/` → Landing/home público
  - `/@:username` → Perfil (Home do cliente)
  - `/@:username/:page` → Páginas internas (about, trabalho, hobby, galeria)
  - `*` → fallback SPA para o `index.html` do Vite via Express
- Usar `useParams` para capturar `:username` e carregar `/{username}/index.json`

### 3. Componentes principais (port do vanilla para React)
- `client/src/components/Loading.tsx` (spinner)
- `client/src/components/Profile/Hero.tsx`
- `client/src/components/Profile/Title.tsx`
- `client/src/components/Navbar/Navbar.tsx` (com itens do index.json, tema claro/escuro)
- `client/src/components/Footer/Footer.tsx`
- `client/src/components/Effect/Effect.tsx` (modelo `effect-marauders`, `background-map`)
- `client/src/pages/PageNotFound.tsx`

### 4. Camada de dados / API client
- `client/src/lib/api.ts`: funções `fetchClientConfig(username)`, `fetchAsset(path)`
- Tipos TypeScript para `ClientConfig`, `Meta`, `NavbarItem`, `Page`, `Asset`, etc.

### 5. Bootstrap React (equivalente ao `main.js`)
- Ler `window.location.pathname`, extrair `@usuario`
- Fetch `/{usuario}/index.json`
- Normalizar assets, páginas, navbar (mesma lógica de `normalizeAssets`, `normalizePages`, `resolveFavicon`)
- Montar App com `react-dom/client` no elemento `#root` (substitui `#children`)

### 6. Ajustes no Express (`server.js`)
- Servir estáticos do Vite: `app.use(express.static(path.join(__dirname, 'client/dist')))`
- Manter rota `GET /` servindo `client/dist/index.html` (ou raiz `index.html`)
- Manter `GET /@:username` lendo `index.json` e injetando meta tags no `index.html` do Vite (pseudo-SSR preservado)
- Manter `GET /@:username/constant/:assetType/:filename` (assets dos clientes)
- Manter `/client`, `/src`, `/app/cms`, `/app/user` como estão
- Fallback SPA: rotas não encontradas (que não sejam API/estático) devolvem `client/dist/index.html`
- Atualizar `global.css` rota se o caminho mudar

### 7. Scripts na raiz (`package.json`)
- `dev`: rodar Vite (dev server) + Express em paralelo (ou só Express servindo estáticos; decidir) — recomendado: `concurrently "vite --config client/vite.config.ts" "node server.js"`
- `build`: `vite build --config client/vite.config.ts`
- `start`: `node server.js` (serve `client/dist`)

### 8. Vercel (opcional/ajuste)
- Atualizar `vercel.json`: builds para `client/dist` estático, routes com fallback SPA
- Observação: Express não roda nativamente no Vercel; se for deployar lá, as rotas de API precisam virar serverless functions (`api/`). Marcar como fora de escopo desta migração.

### 9. Validação
- Rodar `npm run dev` localmente, acessar `http://localhost:3000` e `http://localhost:3000/@jlucasbucalon`
- Verificar carregamento de `index.json`, renderização de perfil, navegação entre páginas, troca de tema, assets (ícones/imagens)
- Verificar meta tags injetadas no HTML fonte para `/@:usuario` (SEO)
- Executar `npm run build` e confirmar geração de `client/dist` sem erros

## Riscos e mitigações
| Risco | Mitigação |
|-------|-----------|
| Perder pseudo-SSR de meta tags | Express continua injetando meta tags no `index.html` do Vite para `/@:username` |
| Quebrar rotas de assets `/@:usuario/constant/*` | Manter rotas existentes no Express inalteradas |
| Dual de dependências (Express + Vite dev) | Separar claramente: Vite só build/dev frontend, Express só servidor |
| Caminhos de assets hard-codados (`/@:usuario/constant/...`) | Centralizar em `api.ts` com helper `assetUrl(username, type, file)` |

## Critério de conclusão
A aplicação React + Vite roda localmente via Express, perfis multi-tenant carregam de `index.json`, navegação SPA funciona, assets são servidos, e `npm run build` gera `client/dist` com sucesso.
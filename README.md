# Nexo

**Sua presença online, do seu jeito.**

O Nexo é uma plataforma de páginas pessoais e comerciais no formato de
cards: em vez de uma página de links simples ou um site tradicional largo,
cada pessoa ou empresa cria **o seu Nexo** — uma página centralizada,
pensada para o celular, com links, conteúdo e identidade visual próprios,
podendo crescer para abas extras (perfil, conteúdo, loja) conforme a
necessidade.

Dois tipos de perfil:

- **Comercial / profissional** — para empresas e pequenos negócios.
- **Pessoa / divulgador de conteúdo** — para criadores e profissionais.

O site do [Bucalonês](https://bucalones.vercel.app) é o exemplo vivo do
formato: página inicial de links e abas de conteúdo em cards.

## Tecnologias

- HTML, CSS e JavaScript puros, com framework SPA próprio (roteador,
  componentes, layouts, tema, loading e otimização em `src/modules/`)
- [Vite](https://vite.dev) como ferramenta de build e desenvolvimento
  (multi-page, middleware no Express em dev)
- Node.js + Express como servidor (pseudo-SSR, APIs de autenticação e CMS)
- Deploy separado: **front na Vercel, back na Render** (ver abaixo)

## Onde roda (front x back)

- **Front (Vercel)** — https://nexo-snowy-rho.vercel.app — publica o build
  do Vite (`dist/`): páginas, login, painel e CMS. É o endereço que o
  usuário acessa.
- **Back (Render)** — https://nexo-uehg.onrender.com — roda o servidor
  Express completo (`npm start`): APIs de autenticação/CMS e o cookie de
  sessão. Fica escondido atrás do front.

A ligação: quando a página está fora do back (Vercel ou domínio próprio),
as chamadas `/api/...` vão para o endereço da Render (ver
`app/user/api/base.js`); servida pelo próprio back ou localmente, continuam
relativas. O servidor libera CORS com credenciais para os aliases
`nexo*.vercel.app` e localhost (origens extras em `FRONTEND_ORIGINS`), e em
produção o cookie de sessão usa `SameSite=None; Secure` para funcionar
cross-site. Localmente nada muda: `npm run dev`/`npm start` servem tudo na
mesma origem.

## Como rodar

Requer Node.js 20 ou mais novo.

```bash
npm install        # instala as dependências
npm run dev        # desenvolvimento: Express + Vite (HMR) em http://localhost:3000
npm run build      # build de produção em dist/
npm run preview    # pré-visualiza o build em http://localhost:4173
npm start          # produção: servidor Express (PORT, padrão 3000)
```

Rotas principais:

| Rota             | O que é                              |
| ---------------- | ------------------------------------ |
| `/`              | Página inicial da plataforma         |
| `/@usuario`      | Página pública de um cliente         |
| `/user/login`    | Entrar                               |
| `/user/register` | Criar conta                          |
| `/user`          | Painel do usuário                    |
| `/cms`           | CMS / administração                  |

## Estrutura

```
index.html          Página inicial (landing da plataforma)
client/             Template público do cliente e páginas de cada @usuario
app/user/           Aplicação do usuário (login, cadastro, painel)
app/cms/            Aplicação do CMS
src/modules/        Framework SPA próprio (router, lib, core, optimize)
src/components/     Componentes e layouts carregados em runtime
src/cms/            Lógica do servidor: auth, clientes, links, SEO, rotas
server.js           Servidor Express (produção e dev com Vite)
public/             robots.txt, sitemap.xml, favicon
doc/                Documentação interna da arquitetura
```

O build do Vite é multi-page (home, client, cms, user). Arquivos que o
runtime carrega por caminho público (`/@usuario/index.json`, componentes em
`/src/components/...`) são copiados para o `dist/` mantendo os mesmos
endereços — ver `vite.config.js`.

## Próximos passos

- Cadastro e painel do cliente completos (perfil comercial e pessoal)
- Painel de administração (ADM) para supervisionar a plataforma
- Aba de loja em cards, seguindo o mesmo formato
- APIs de escalabilidade e segurança; vinculação com canais de venda
- Unificar observers do runtime e revisar fetches de cache (ver `aviso.txt`)

## Avisos

- O desenvolvimento acontece nos momentos livres do autor, que é o único
  responsável por design e programação.
- A plataforma é construída com a biblioteca/framework SPA do próprio autor.

# gs-react-context-api

Estudo dirigido para demonstrar autenticacao simples com React Context API.

## Objetivo

Construir um fluxo de login com:

- estado global de autenticacao em Context API
- dashboard acessivel apenas para usuario autenticado
- persistencia da sessao em localStorage

## Executar localmente

```bash
npm install
npm run dev
```

Abra o navegador em `http://localhost:5173`.

## Credenciais de estudo

- Usuario: qualquer texto
- Senha: `123456`

## Fluxo implementado

1. Usuario realiza login na rota `/login`.
2. Context API salva `isAuthenticated` e `user`.
3. Rota `/dashboard` e protegida por `ProtectedRoute`.
4. Sessao e salva em localStorage e reidratada no carregamento.
5. Logout remove estado de memoria e localStorage.

## Estrutura principal

- `src/context/AuthContext.jsx`: estado global de autenticacao.
- `src/hooks/useAuth.js`: hook para consumo do contexto.
- `src/routes/ProtectedRoute.jsx`: guarda de rotas privadas.
- `src/pages/Login.jsx`: formulario de login.
- `src/pages/Dashboard.jsx`: painel com usuario logado.
- `src/services/authStorage.js`: persistencia no localStorage.

## Trilha didatica por sessoes

- `docs/01-setup.md`
- `docs/02-router.md`
- `docs/03-context.md`
- `docs/04-login.md`
- `docs/05-protected-route.md`
- `docs/06-localstorage.md`
- `docs/07-consolidacao.md`

## Estrategia de branches sugerida

1. `01-setup`
2. `02-router`
3. `03-context`
4. `04-login-context`
5. `05-protected-route`
6. `06-localstorage`
7. `07-final` (opcional)

## Como navegar entre as etapas

Use os comandos abaixo para trocar de etapa durante o estudo:

```bash
git checkout 01-setup
git checkout 02-router
git checkout 03-context
git checkout 04-login-context
git checkout 05-protected-route
git checkout 06-localstorage
git checkout 07-final
```

Para voltar para a branch principal:

```bash
git checkout main
```

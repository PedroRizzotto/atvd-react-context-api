# Sessao 2 - Router e fluxo de navegacao

## Objetivo

Configurar React Router e mapear as rotas principais da aplicacao.

## Ponto de partida

Branch com setup base e telas prontas.

## O que muda nesta sessao

- `BrowserRouter` no ponto de entrada
- rotas declarativas para login e dashboard
- fallback de rota invalida

## Passo a passo

1. Envolver a aplicacao com `BrowserRouter`.
2. Declarar rotas em `App.jsx`.
3. Definir redirecionamentos com `Navigate`.

## Checklist

- [ ] `/login` abre corretamente
- [ ] `/dashboard` abre corretamente
- [ ] rota desconhecida redireciona para `/login`

## Erros comuns

- Esquecer `BrowserRouter` no `main.jsx`.
- Conflito entre caminhos de rota.

## Proxima sessao

Criar o estado global de autenticacao com Context API.

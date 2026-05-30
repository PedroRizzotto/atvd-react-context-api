# Sessao 5 - Rota protegida

## Objetivo

Restringir o acesso da rota de dashboard para usuarios autenticados.

## Ponto de partida

Login funcionando e contexto atualizado no submit.

## O que muda nesta sessao

- criacao de `ProtectedRoute`
- verificacao de `isAuthenticated`
- redirecionamento para `/login` quando necessario

## Passo a passo

1. Criar componente de protecao de rota.
2. Encapsular rota `/dashboard` com esse componente.
3. Testar acesso direto via URL sem login.

## Checklist

- [ ] sem login, `/dashboard` redireciona
- [ ] com login, `/dashboard` abre normalmente
- [ ] logout remove acesso a rota privada

## Erros comuns

- Inverter condicao de autenticacao.
- Esquecer `replace` no `Navigate`.

## Proxima sessao

Persistir sessao no localStorage para manter login apos refresh.

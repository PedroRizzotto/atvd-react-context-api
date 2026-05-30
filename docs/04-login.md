# Sessao 4 - Login integrado ao Context

## Objetivo

Enviar dados do formulario de login para o contexto e ativar sessao.

## Ponto de partida

Context API pronta e app com rotas funcionando.

## O que muda nesta sessao

- formulario controlado de login
- validacao simples de usuario e senha
- chamada de `login()` no submit
- redirecionamento para dashboard apos autenticacao

## Passo a passo

1. Criar estados locais para usuario/senha.
2. Validar campos antes de autenticar.
3. Chamar `login({ username })`.
4. Redirecionar para `/dashboard`.

## Checklist

- [ ] login com senha valida libera o fluxo
- [ ] dashboard exibe usuario logado
- [ ] erro aparece para senha invalida

## Erros comuns

- Esquecer `event.preventDefault()`.
- Nao limpar mensagens de erro apos sucesso.

## Proxima sessao

Bloquear acesso ao dashboard para nao autenticados.

# Sessao 3 - Context API para autenticacao

## Objetivo

Criar um estado global para saber se o usuario esta autenticado e quem e esse usuario.

## Ponto de partida

Router configurado e navegacao funcionando.

## O que muda nesta sessao

- `AuthContext` com `isAuthenticated` e `user`
- funcoes `login` e `logout`
- hook `useAuth` para consumo
- `AuthProvider` no topo da aplicacao

## Passo a passo

1. Criar `AuthContext` com `createContext`.
2. Expor provider com estado e acoes.
3. Criar hook customizado para evitar uso direto do contexto.
4. Envolver o app com `AuthProvider`.

## Checklist

- [ ] login/logout disponiveis em qualquer componente
- [ ] dashboard consegue ler usuario do contexto
- [ ] sem prop drilling para dados de autenticacao

## Erros comuns

- Tentar usar `useAuth` fora do provider.
- Esquecer de exportar o provider no ponto de entrada.

## Proxima sessao

Conectar o formulario de login ao contexto.

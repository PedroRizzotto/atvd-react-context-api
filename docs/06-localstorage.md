# Sessao 6 - Persistencia com localStorage

## Objetivo

Manter sessao de login entre recarregamentos da pagina.

## Ponto de partida

Rota protegida ativa com autenticacao em memoria.

## O que muda nesta sessao

- funcoes de salvar, carregar e limpar sessao
- leitura inicial no bootstrap do contexto
- limpeza do storage no logout

## Passo a passo

1. Criar modulo de persistencia (`authStorage`).
2. Salvar sessao ao logar.
3. Reidratar estado inicial no provider.
4. Limpar sessao no logout.

## Checklist

- [ ] refresh preserva usuario autenticado
- [ ] logout remove sessao persistida
- [ ] dados invalidos no storage sao ignorados

## Erros comuns

- Falha de parse JSON sem try/catch.
- Inconsistencia entre estado de memoria e storage.

## Proxima sessao

Consolidar material didatico e organizar trilha de branches.

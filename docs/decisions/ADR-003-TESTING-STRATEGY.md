
# ADR-003 — Estratégia de Testes Automatizados

- Status: Aceito.
- Data: 21/12/2026.

## Contexto

Com o início do desenvolvimento da API, surgiu a necessidade de estabelecer uma estratégia de testes que permita verificar o comportamento da aplicação e identificar regressões durante sua evolução.

## Decisão

Foram escolhidas as seguintes ferramentas:

- Vitest: execução e organização dos testes automatizados.
- Supertest: realização de requisições HTTP durante os testes.
- TypeScript: verificação estática dos arquivos de produção e testes.

Os testes serão organizados em uma pasta independente chamada `tests/`.

## Configuração

O projeto utilizará duas configurações TypeScript:

- tsconfig.json: compilação do código de produção.
- tsconfig.test.json: verificação de tipos incluindo os testes.

## Primeiro teste implementado

Endpoint: GET /api/health

Verificações:

- Status HTTP 200.
- Content-Type application/json.
- Corpo da resposta JSON.
- Valores esperados de status e message.

## Resultados

- 1 arquivo de testes aprovado.
- 1 teste aprovado.
- Typecheck aprovado.
- Build de produção aprovado.

## Justificativas

A utilização de testes automatizados permite verificar o comportamento esperado da API sem depender exclusivamente de verificações manuais.

A separação entre aplicação e inicialização do servidor permite importar a aplicação diretamente nos testes, sem iniciar uma porta HTTP fixa.

## Consequências

- Funcionalidades novas deverão possuir testes compatíveis com seus requisitos.
- Alterações na aplicação deverão ser acompanhadas de verificações de regressão.
- Os testes permanecerão separados dos arquivos de produção.


# ADR-001 — Escolha da Stack Tecnológica

- Status: Aceito.
- Data: 21/12/2026.

## Contexto

O CoopFinance API tem como objetivo ser uma aplicação backend REST, desenvolvida com boas práticas de engenharia de software e preparada para evoluir em funcionalidades e complexidade.

Era necessário selecionar uma stack que permitisse desenvolver uma API organizada, testável e com boa documentação.

## Decisão

Foram escolhidas as seguintes tecnologias para a implementação inicial:

- Node.js: ambiente de execução JavaScript.
- TypeScript: linguagem com tipagem estática.
- Express 5: framework para construção da API HTTP.
- TSX: execução de TypeScript durante o desenvolvimento.
- npm: gerenciamento de dependências.

O projeto utiliza ES Modules e configuração de módulos NodeNext.

## Justificativas

### Node.js

Permite executar JavaScript no backend e construir aplicações orientadas a requisições HTTP.

### TypeScript

Adiciona tipagem estática e permite identificar determinadas inconsistências durante o desenvolvimento.

### Express

Oferece recursos para organização de rotas, middlewares e respostas HTTP.

### TSX

Facilita a execução de arquivos TypeScript durante o desenvolvimento.

## Consequências

- O projeto terá tipagem estática.
- A aplicação utilizará o padrão ES Modules.
- As responsabilidades serão separadas em módulos.
- Será necessário configurar a compilação para produção.
- As dependências serão gerenciadas pelo npm.

## Revisão futura

A stack poderá ser reavaliada conforme surgirem novas necessidades técnicas ou limitações arquiteturais.

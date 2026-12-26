
# CoopFinance API

API REST para gerenciamento financeiro pessoal, desenvolvida como projeto de portfólio utilizando Node.js, TypeScript e Express.

> Status: Em desenvolvimento.

## Sobre o projeto

O CoopFinance é uma aplicação fictícia de gestão financeira, criada com o objetivo de aplicar conhecimentos de engenharia de software no desenvolvimento de uma API REST.

A proposta é permitir que usuários organizem suas contas, receitas, despesas e movimentações financeiras.

O projeto possui finalidade educacional e não realiza operações bancárias reais.

## Tecnologias

- Node.js
- TypeScript
- Express 5
- TSX
- npm
- Git
- Zod

## Funcionalidades implementadas

- [x] Inicialização do servidor HTTP.
- [x] Endpoint de verificação de disponibilidade.
- [x] Organização modular de rotas com Express Router.
- [x] Middleware para rotas inexistentes (404).
- [x] Tratamento centralizado de erros (500).
- [x] Testes automatizados com Vitest e Supertest.
- [x] Infraestrutura de validação de dados com Zod.
- [x] Middleware reutilizável de validação.
- [x] Tratamento padronizado de erros de validação.
- [x] Cadastro de categorias financeiras.
- [x] Listagem de categorias.
- [x] Classificação entre receitas e despesas.
- [x] Prevenção de categorias duplicadas.
- [x] Arquitetura em camadas.
- [ ] Cadastro e autenticação de usuários.
- [ ] Gerenciamento de contas financeiras.
- [ ] Cadastro de receitas e despesas.
- [ ] Gerenciamento de categorias.
- [ ] Consulta e filtragem de transações.
- [ ] Relatórios financeiros.

## Requisitos

- Node.js 26.13.1 ou compatível com a configuração do projeto.
- npm.
- Git.

## Instalação

Clone o repositório e acesse sua pasta:

```bash
git clone <URL_DO_REPOSITORIO>
cd coopfinance-api
```

Instale as dependências:

```bash
npm ci
```

## Executando em desenvolvimento

```bash
npm run dev
```

O servidor será iniciado na porta 3000 por padrão.

## Verificações

Verificar os tipos:

```bash
npm run typecheck
```

Compilar o projeto:

```bash
npm run build
```

Executar a versão compilada:

```bash
npm start
```

## Endpoints disponíveis

| Método | Endpoint | Descrição |
|---|---|---|
| POST | /api/categories | Cadastrar categoria |
| GET | /api/categories | Listar categorias |
> Atualmente, o módulo de categorias utiliza armazenamento
> temporário em memória. A integração com PostgreSQL
> será implementada em uma etapa posterior.

### Exemplo de resposta

```json
{
  "status": "success",
  "message": "CoopFinance API is running!"
}
```

## Documentação técnica

A documentação complementar está disponível na pasta `docs/`.

- `PROJECT_LOG.md`: histórico de desenvolvimento.
- `decisions/`: decisões arquiteturais do projeto.

## Objetivos do projeto

- Aplicar boas práticas de engenharia de software.
- Desenvolver uma API REST organizada e escalável.
- Implementar autenticação e segurança.
- Trabalhar com banco de dados relacional.
- Desenvolver testes automatizados.
- Aplicar versionamento com Git.
- Documentar decisões e funcionalidades.

## Autor

Desenvolvido como projeto de portfólio para demonstrar conhecimentos em desenvolvimento de software.

## Testes e qualidade

O projeto utiliza Vitest e Supertest para testes automatizados e validação de endpoints HTTP.

Executar os testes:

```bash
npm test
```

Verificar os tipos TypeScript, incluindo os testes:

```bash
npm run typecheck
```

Compilar a aplicação:

```bash
npm run build
```

## Estrutura de testes

Os testes estão organizados na pasta `tests/`, separados do código de produção localizado em `src/`.

## Arquitetura inicial

```text
src/
├── middlewares/
│   ├── error.middleware.ts
│   └── not-found.middleware.ts
│
├── routes/
│   └── health.routes.ts
│
├── app.ts
└── server.ts

tests/
└── app.test.ts
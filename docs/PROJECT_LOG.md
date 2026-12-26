
# CoopFinance API — Histórico de Desenvolvimento

## Sobre este documento

Este arquivo registra a evolução técnica do CoopFinance API, incluindo funcionalidades implementadas, tecnologias utilizadas, decisões tomadas, testes realizados e aprendizados.

---

## Marco 01 — Configuração do ambiente e primeiro servidor

**Data do registro:** 21/12/2026

**Status:** Concluído.

### Objetivo

Preparar o ambiente de desenvolvimento e implementar o primeiro servidor HTTP da aplicação.

### Ambiente configurado

- Node.js: 26.13.1
- npm: 11.20.0
- TypeScript: 7.0.2
- TSX: 4.23.15
- FNM: 1.39.0
- Git: 2.54.0.windows.1

### Tecnologias adicionadas

- Express 5
- TypeScript
- TSX
- @types/node
- @types/express

### Implementações realizadas

1. Criação da estrutura inicial do projeto.
2. Configuração do package.json.
3. Configuração do TypeScript através do tsconfig.json.
4. Configuração dos módulos ES (ESM).
5. Separação entre app.ts e server.ts.
6. Configuração do servidor HTTP na porta 3000.
7. Implementação do middleware express.json().
8. Implementação do endpoint GET /api/health.
9. Configuração dos scripts de desenvolvimento e compilação.

### Estrutura arquitetural inicial

- app.ts: configuração da aplicação Express, middlewares e rotas.
- server.ts: inicialização do servidor HTTP.

### Testes e validações

| Verificação | Resultado |
|---|---|
| Inicialização do servidor | Aprovado |
| GET /api/health | Aprovado |
| TypeScript typecheck | Aprovado |
| Compilação do projeto | Aprovado |

### Resultado do endpoint

```json
{
  "status": "success",
  "message": "CoopFinance API is running!"
}
```

### Decisões técnicas

- Utilização de TypeScript para tipagem estática.
- Utilização do Express 5 para desenvolvimento da API.
- Utilização de ES Modules.
- Separação da configuração da aplicação e inicialização do servidor.
- Utilização do TSX durante o desenvolvimento.

### Aprendizados

- Funcionamento do Node.js e npm.
- Gerenciamento de dependências.
- Configuração do TypeScript.
- Conceito de servidor HTTP.
- Funcionamento de rotas e métodos HTTP.
- Utilização de middlewares.
- Separação de responsabilidades.

### Próximas atividades

- Configurar Git e GitHub.
- Organizar o tratamento de erros.
- Implementar organização de rotas.
- Configurar testes automatizados.
- Preparar documentação dos endpoints.

---

## Marco 02 — Configuração do Git e publicação no GitHub

**Data:** 21/12/2026

**Status:** Concluído.

### Objetivo

Configurar o controle de versão do projeto e publicar o repositório no GitHub.

### Implementações realizadas

1. Inicialização do repositório Git local.
2. Criação da branch principal `main`.
3. Configuração da identidade do desenvolvedor.
4. Configuração de e-mail privado para os commits deste projeto.
5. Criação do arquivo `.gitignore`.
6. Configuração do repositório remoto `origin`.
7. Criação do primeiro commit.
8. Publicação da branch principal no GitHub.

### Convenções adotadas

Utilização de Conventional Commits para padronizar as mensagens de commit.

Exemplo:

`feat: initialize CoopFinance API with health endpoint`

### Validações realizadas

| Verificação | Resultado |
|---|---|
| Inicialização do Git | Aprovado |
| Configuração do usuário | Aprovado |
| Arquivos ignorados | Aprovado |
| Primeiro commit | Aprovado |
| Publicação no GitHub | Aprovado |
| Sincronização das branches | Aprovado |
| Working tree clean | Aprovado |

### Primeiro commit

- Hash curto: `f2d8493`
- Branch: `main`
- Repositório remoto: `origin`

### Aprendizados

- Diferença entre Git e GitHub.
- Funcionamento da staging area.
- Criação e gerenciamento de commits.
- Configuração de branches.
- Utilização de repositórios remotos.
- Publicação de código através de git push.
- Importância do arquivo `.gitignore`.
- Organização do histórico de desenvolvimento.

---

## Marco 03 — Implementação dos primeiros testes automatizados

**Data:** 21/12/2026

**Status:** Concluído.

### Objetivo

Estabelecer a infraestrutura inicial de testes automatizados do CoopFinance API.

### Tecnologias utilizadas

- Vitest 5.1.2
- Supertest 7.3.2
- @types/supertest 7.2.1
- TypeScript 7.0.2

### Implementações realizadas

1. Instalação das ferramentas de testes.
2. Criação da pasta tests.
3. Implementação de tests/app.test.ts.
4. Criação de tsconfig.test.json.
5. Configuração do script npm test.
6. Atualização do script typecheck.
7. Separação entre compilação de produção e verificação dos testes.

### Testes implementados

GET /api/health:

- Verificação do status HTTP.
- Verificação do Content-Type.
- Verificação do conteúdo JSON.

### Resultados

| Verificação | Resultado |
|---|---|
| Testes automatizados | 1 aprovado |
| Typecheck | Aprovado |
| Build | Aprovado |

### Aprendizados

- Conceitos de testes automatizados.
- Testes de integração HTTP.
- Utilização de assertions.
- Separação entre testes e código de produção.
- Verificação de tipos em arquivos de teste.
- Importância dos testes de regressão.

### Próximos objetivos

- Expandir a cobertura de testes.
- Organizar as rotas.
- Implementar tratamento centralizado de erros.

---

## Marco 04 — Modularização de rotas e tratamento de erros

**Data:** 21/12/2026

**Status:** Concluído.

### Objetivo

Melhorar a organização arquitetural da API e implementar tratamento centralizado de erros.

### Implementações realizadas

1. Criação da pasta routes.
2. Criação de health.routes.ts.
3. Criação da pasta middlewares.
4. Implementação de not-found.middleware.ts.
5. Implementação de error.middleware.ts.
6. Refatoração de app.ts.
7. Separação entre registro de rotas e configuração principal.

### Comportamentos implementados

- HTTP 200 para a rota de saúde.
- HTTP 404 para rotas inexistentes.
- HTTP 500 para erros inesperados.
- Padronização de respostas JSON.
- Proteção contra exposição de detalhes internos.

### Testes automatizados

| Cenário | Resultado |
|---|---|
| GET /api/health | Aprovado |
| GET /api/unknown | Aprovado |
| Erro interno HTTP 500 | Aprovado |
| Typecheck | Aprovado |
| Build | Aprovado |

### Aprendizados

- Utilização do Express Router.
- Organização modular de rotas.
- Funcionamento de middlewares.
- Tratamento centralizado de exceções.
- Diferenças entre erros HTTP 4xx e 5xx.
- Testes de integração HTTP.
- Proteção de informações internas.

### Próximas atividades

- Implementar validação de dados com Zod.
- Estruturar controllers e services.
- Evoluir o tratamento de erros.
- Desenvolver os primeiros módulos de negócio.

---

## Marco 05 — Infraestrutura de validação com Zod

**Data:** 25/12/2026

**Status:** Concluído.

### Objetivo

Implementar uma infraestrutura reutilizável para validação dos dados recebidos pela API.

### Tecnologias

- Zod
- TypeScript
- Express
- Vitest
- Supertest

### Implementações realizadas

1. Instalação do Zod como dependência de produção.
2. Criação de validate.middleware.ts.
3. Implementação de validação utilizando safeParse().
4. Integração dos erros Zod ao error.middleware.ts.
5. Padronização das respostas HTTP 400.
6. Criação de testes isolados para validação.

### Testes implementados

- Validação de dados corretos.
- Normalização utilizando trim().
- Rejeição de dados inválidos.
- Verificação do status HTTP 400.
- Verificação da estrutura de erros.

### Resultados

- 5 testes automatizados aprovados.
- Typecheck aprovado.
- Build de produção aprovado.

### Aprendizados

- Diferença entre validação estática e validação em tempo de execução.
- Criação de schemas.
- Funcionamento do safeParse().
- Inferência de tipos.
- Middleware reutilizável.
- Tratamento centralizado de erros de validação.

### Próximos objetivos

- Criar o primeiro módulo de negócio.
- Introduzir Controllers e Services.
- Integrar os schemas Zod aos endpoints reais.
- Implementar persistência de dados.

---

## Marco 06 — Primeiro módulo de negócio: categorias financeiras

**Data:** 25/12/2026

**Status:** Implementado e testado.

### Funcionalidades

- Cadastro de categorias.
- Listagem de categorias.
- Classificação entre receitas e despesas.
- Prevenção de categorias duplicadas.

### Arquitetura implementada

- Category Domain.
- Category Schema.
- Category Repository.
- InMemoryCategoryRepository.
- Category Service.
- Category Controller.
- Category Routes.

### Regras de negócio

- Nome obrigatório entre 3 e 40 caracteres.
- Tipos INCOME e EXPENSE.
- Normalização dos nomes.
- Prevenção de duplicidade por nome e tipo.

### Endpoints

- POST /api/categories.
- GET /api/categories.

### Infraestrutura

- Application Factory com createApp().
- Injeção de dependências.
- Repositório temporário em memória.

### Qualidade

- 21 testes automatizados aprovados.
- Typecheck aprovado.
- Build aprovado.
- Testes manuais dos endpoints.

### Limitações conhecidas

Os dados são armazenados em memória e não permanecem disponíveis após o reinício do servidor.

### Próximos objetivos

- Implementar consulta individual.
- Implementar atualização e exclusão.
- Introduzir persistência PostgreSQL.

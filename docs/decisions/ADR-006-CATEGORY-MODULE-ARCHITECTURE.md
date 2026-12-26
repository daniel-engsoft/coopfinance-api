
# ADR-006 — Arquitetura do Módulo de Categorias

- Status: Aceito.
- Data: 25/12/2026.

## Contexto

O CoopFinance precisa permitir que usuários organizem suas movimentações financeiras em categorias de receitas e despesas.

Para isso, foi necessário implementar o primeiro módulo de negócio da aplicação.

## Decisão

Implementar o módulo de categorias utilizando separação de responsabilidades entre:

- Domain: definição da entidade Category.
- Schema: validação dos dados com Zod.
- Repository: acesso e armazenamento dos dados.
- Service: aplicação das regras de negócio.
- Controller: coordenação das operações HTTP.
- Routes: definição dos endpoints.

## Regras de negócio

- Categorias devem possuir nome entre 3 e 40 caracteres.
- Os tipos permitidos são INCOME e EXPENSE.
- Nomes são normalizados removendo espaços externos.
- Não são permitidas categorias duplicadas do mesmo tipo, ignorando diferenças de maiúsculas e minúsculas.
- O mesmo nome pode existir em tipos diferentes.

## Persistência

Foi adotado inicialmente um repositório em memória.

Essa implementação é temporária e não garante persistência após o encerramento do processo.

A interface CategoryRepository permite substituir a implementação por uma solução baseada em PostgreSQL sem modificar as regras de negócio.

## Injeção de dependências

A aplicação utiliza createApp() para receber uma implementação de CategoryRepository.

Isso permite fornecer diferentes implementações para execução e testes automatizados.

## Endpoints

| Método | Endpoint | Descrição |
|---|---|---|
| POST | /api/categories | Cadastrar categoria |
| GET | /api/categories | Listar categorias |

## Testes

Foram implementados testes para:

- Cadastro de categorias.
- Consulta de categorias.
- Validação de dados.
- Rejeição de duplicidades.
- Diferentes tipos de categoria.
- Isolamento dos testes de integração.

## Consequências

- Arquitetura modular.
- Separação entre regras de negócio e persistência.
- Facilidade de substituição do repositório.
- Melhor testabilidade.
- Preparação para integração com PostgreSQL e Prisma.

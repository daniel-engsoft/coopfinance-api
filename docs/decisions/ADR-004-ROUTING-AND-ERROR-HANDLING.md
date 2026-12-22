
# ADR-004 — Organização de Rotas e Tratamento de Erros

- Status: Aceito.
- Data: 21/12/2026.

## Contexto

Com o crescimento da aplicação, tornou-se necessário separar as rotas da configuração principal do Express e estabelecer uma estratégia centralizada de tratamento de erros.

Manter todas as rotas e tratamentos dentro de app.ts dificultaria a manutenção e a expansão da API.

## Decisão

Adotar o Express Router para separar as rotas em módulos independentes.

Implementar dois middlewares:

- notFoundHandler: responsável por requisições para rotas inexistentes.
- errorHandler: responsável pelo tratamento centralizado de erros inesperados.

## Organização

- routes/health.routes.ts: rotas relacionadas à disponibilidade da API.
- middlewares/not-found.middleware.ts: tratamento de HTTP 404.
- middlewares/error.middleware.ts: tratamento de HTTP 500.

## Ordem de execução

1. Middleware de interpretação JSON.
2. Registro dos roteadores.
3. Middleware de rotas inexistentes.
4. Middleware centralizado de erros.

## Padronização das respostas

### Rota inexistente

Status: HTTP 404.

Resposta:

{
  "status": "error",
  "message": "Route not found",
  "path": "/api/unknown"
}

### Erro interno

Status: HTTP 500.

Resposta:

{
  "status": "error",
  "message": "Internal server error"
}

Detalhes internos não são enviados ao consumidor da API.

## Testes

Foram implementados testes automatizados para:

- Resposta bem-sucedida da rota de saúde.
- Resposta HTTP 404 para rotas inexistentes.
- Resposta HTTP 500 para erros inesperados.
- Não exposição de detalhes internos na resposta.

## Consequências

- Melhor organização das rotas.
- Separação de responsabilidades.
- Tratamento consistente de erros.
- Maior facilidade de manutenção.
- Estrutura preparada para expansão da API.

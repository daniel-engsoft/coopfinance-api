
# ADR-002 — Separação entre app.ts e server.ts

- Status: Aceito.
- Data: 21/12/2026.

## Contexto

A aplicação precisa configurar suas rotas, middlewares e demais componentes HTTP, além de possuir um ponto responsável pela inicialização do servidor.

Colocar todas essas responsabilidades em um único arquivo poderia dificultar a manutenção e os testes conforme o projeto crescesse.

## Decisão

A aplicação terá dois módulos principais:

### app.ts

Responsável por:

- Criar a instância do Express.
- Configurar middlewares.
- Registrar rotas.
- Exportar a aplicação.

### server.ts

Responsável por:

- Importar a aplicação.
- Definir a porta de execução.
- Inicializar o servidor HTTP.

## Justificativas

A separação segue o princípio de responsabilidade única e facilita a organização do código.

Também permite importar a aplicação sem precisar iniciar o servidor HTTP, o que será útil na implementação de testes de integração.

## Consequências

- Melhor organização do código.
- Maior facilidade para testar a aplicação.
- Menor acoplamento entre configuração e inicialização.
- Estrutura preparada para crescimento.

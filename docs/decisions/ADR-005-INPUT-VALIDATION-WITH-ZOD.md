
# ADR-005 — Validação de Dados com Zod

- Status: Aceito.
- Data: 25/12/2026.

## Contexto

A API recebe dados externos através de requisições HTTP.

Esses dados não devem ser considerados confiáveis apenas porque o projeto utiliza TypeScript.

É necessário validar os dados durante a execução, garantindo que respeitem os formatos e as estruturas esperadas.

## Decisão

Adotar Zod como biblioteca de validação de dados.

Implementar um middleware reutilizável chamado validateBody, responsável por validar o corpo das requisições através de schemas Zod.

## Funcionamento

1. O middleware recebe um schema.
2. Executa safeParse sobre request.body.
3. Encaminha erros de validação ao middleware centralizado.
4. Retorna os dados processados pelo schema quando a validação é bem-sucedida.

## Tratamento de erros

Dados inválidos retornam HTTP 400.

A resposta segue um formato padronizado:

{
  "status": "error",
  "message": "Validation failed",
  "issues": [
    {
      "path": ["name"],
      "message": "Name must contain at least 3 characters"
    }
  ]
}

## Testes

Foram implementados testes para:

- Aceitar dados válidos.
- Normalizar valores utilizando trim().
- Rejeitar dados inválidos.
- Retornar HTTP 400.
- Informar os campos que apresentaram problemas.

Os testes utilizam uma aplicação Express isolada.

## Justificativas

O Zod permite validar dados durante a execução e inferir tipos TypeScript a partir dos schemas.

A utilização de um middleware genérico evita duplicação de lógica entre endpoints.

## Consequências

- Maior consistência na entrada de dados.
- Menor risco de processar informações inválidas.
- Padronização de erros de validação.
- Facilidade de reutilização dos schemas.
- Separação entre validação HTTP e regras de negócio.

## Observação

A infraestrutura de validação foi implementada e testada isoladamente. Sua integração aos endpoints de negócio ocorrerá durante a implementação dos módulos funcionais.

## Revisão futura

As regras de negócio também deverão ser protegidas na camada de serviços, independentemente da validação realizada na entrada HTTP.

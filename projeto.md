Projeto: API Simulador de Investimentos (backend)

Visão geral
-----------
API REST para simular investimentos com entidades: assets, simulations, simulation_assets, simulation_snapshots e scenarios. Implementada em TypeScript com Fastify e Drizzle ORM (Postgres).

Stack
-----
- Node.js + TypeScript
- Fastify (API)
- Drizzle ORM + pg (Postgres)
- Zod (validação)
- tsx (dev)

Estrutura de pastas (principais)
-------------------------------
src/
  server.ts            - bootstrap do servidor
  app.ts               - cria e registra plugins/rotas
  config/env.ts        - valida variáveis de ambiente (Zod)
  db/
    client.ts          - instancia drizzle (exporta `db`)
    schema/dindin.ts   - definições das tabelas
  modules/dindin/
    dindin.routes.ts   - registro das rotas HTTP
    dindin.controller.ts - handlers (validação + chamam service)
    dindin.service.ts  - lógica intermediária, chama repository
    dindin.repository.ts - acesso ao banco (drizzle)
    dindin.schema.ts   - Zod schemas e tipos de entrada

Camadas da arquitetura
----------------------
- Routes: definem endpoints e vinculam handlers do controller.
- Controller: recebe FastifyRequest, valida payloads com Zod e delega ao service; lida com status HTTP e respostas.
- Service: orquestra lógica de negócio mínima e delega persistência ao repository. Recebe dados já validados.
- Repository: implementação Drizzle ORM; insere e lista registros nas tabelas (use .values(...).returning() e db.select().from(...)).

Schema do banco (resumo)
------------------------
Tabelas (src/db/schema/dindin.ts):
- assets
  - id, name, ticker, type (enum: renda_fixa|acoes|fii|cripto), annualRate (numeric), currency
- simulations
  - id, name, description, initialAmount (numeric), monthlyContribution (numeric), durationMonths, createdAt
- simulation_assets
  - id, simulationId (FK), assetId (FK), allocationPercent (numeric)
- simulation_snapshots
  - id, simulationId (FK), month, totalValue, totalContributed, totalGain, recordedAt
- scenarios
  - id, simulationId (FK), label, rateOverride (numeric), notes

Observação: Drizzle/PG mapeia tipos numeric/decimal para string em TS; repository converte números para string antes do insert.

Rotas disponíveis
-----------------
- POST  /assets            -> cria asset
- GET   /assets            -> lista assets
- POST  /simulations       -> cria simulation
- GET   /simulations       -> lista simulations
- POST  /simulation-assets -> cria simulation_asset
- GET   /simulation-assets -> lista simulation_assets
- POST  /scenarios         -> cria scenario
- GET   /scenarios         -> lista scenarios

Validação
---------
Entradas são validadas com Zod (src/modules/dindin/dindin.schema.ts):
- createAssetSchema
- createSimulationSchema
- createSimulationAssetSchema
- createScenarioSchema

Como rodar o projeto
--------------------
1. Configurar variáveis de ambiente (ex.: .env) exigidas por src/config/env.ts:
   - NODE_ENV (development|production|test)
   - PORT
   - DATABASE_URL
   - GROQ_API_KEY
   - GROQ_MODEL

2. Instalar dependências:
   npm install

3. Rodar em desenvolvimento:
   npm run dev
   (usa `tsx watch src/server.ts` — o servidor inicia conforme env.PORT)

4. Build (opcional):
   npm run build

Banco de dados
--------------
- Postgres (connection via env.DATABASE_URL)
- Drizzle ORM configurado em src/db/client.ts (usa Pool do pg)
- Migrations: projeto inclui `drizzle-kit` como devDependency — recomendar usar para criar migrações/seed quando necessário.

Testes e validação manual
-------------------------
- Usar curl / HTTP client (Postman, Insomnia) para testar endpoints.
- Exemplos:
  curl -X POST http://localhost:PORT/assets -H "Content-Type: application/json" -d '{"name":"Tesouro","ticker":"TSEA","type":"renda_fixa","annualRate":5,"currency":"BRL"}'

Observações finais
------------------
- Arquitetura simples e modular: facilita testes e substituição de camada de persistência.
- Próximos passos recomendados: adicionar logging estruturado, testes unitários/integration, validação de erros e tratamentos de transações onde necessário.

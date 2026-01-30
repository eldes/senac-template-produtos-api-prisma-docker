# Produtos API (Node + Express + TypeScript + Prisma)

Projeto-base simples para a atividade individual (Docker no ambiente de desenvolvimento).

## Stack

- Node.js + Express
- TypeScript
- Prisma ORM
- PostgreSQL (via Docker)

## Estrutura de pastas

```
produtos-api/
  prisma/
    schema.prisma
  src/
    controllers/
    routes/
    index.ts
    prisma.ts
  docker-compose.yml
  .env.example
```

## Endpoints

- `GET /produtos` — lista
- `GET /produtos/:id` — detalhe
- `POST /produtos` — cria
- `PUT /produtos/:id` — atualiza
- `DELETE /produtos/:id` — remove

Payload de exemplo (`POST /produtos`):

```json
{
  "nome": "Camiseta",
  "precoCents": 9900,
  "imageUrl": "https://..."
}
```

## Antes de rodar esse projeto:

1. Criar o arquivo .env;
2. Criar o modelo do Prisma no schema.prisma;
3. Criar um `docker-compose.yml` com um serviço Postgres;
4. Criar os scripts acima no `package.json`;
5. Documentem aqui no README quais comandos usaram.

## Rodando (modo dev)

### 1) Pré-requisitos

- Node.js (LTS)
- Docker Desktop + Docker Compose

### 2) Instalar dependências

```bash
npm install
```

### 3) Subir o Postgres no Docker

> Os scripts abaixo devem ser adicionados no `package.json`.

```bash
npm run docker:up
```

Para ver status e logs:

```bash
npm run docker:ps
npm run docker:logs
```

Para parar/remover os containers:

```bash
npm run docker:down
```

### 4) Configurar variáveis de ambiente

Crie o arquivo `.env` a partir do exemplo:

```bash
cp .env.example .env
```

### 5) Prisma (gerar cliente + migrar)

```bash
npm run prisma:generate
npm run prisma:migrate
```

> `prisma:migrate` roda `prisma migrate dev`.

### 6) Rodar a API

```bash
npm run dev
```

A API sobe em:

- `http://localhost:3000`

## Como criar (ou alterar) os scripts de Docker

No `package.json`, a seção `scripts` pode ter:

- `docker:up` → `docker compose up -d`
- `docker:down` → `docker compose down`
- `docker:logs` → `docker compose logs -f`
- `docker:ps` → `docker compose ps`

## Passo posterior: adicionar PGAdmin no Docker

O `docker-compose.yml` já tem um bloco **comentado** de `pgadmin`. Para ativar:

1. Descomente o serviço `pgadmin`;
2. Suba novamente:

```bash
npm run docker:up
```

3. Abra no navegador:

- `http://localhost:5050`

Credenciais padrão (do compose):

- e-mail: `admin@admin.com`
- senha: `admin`

### Conectando o PGAdmin ao Postgres do Compose

No PGAdmin, crie um servidor e use:

- Host name/address: `db`
- Port: `5432`
- Maintenance database: `produtos`
- Username: `postgres`
- Password: `postgres`

> **Por que host = `db`?** Porque, dentro da rede do Docker Compose, o serviço Postgres é acessível pelo nome do serviço.

## Observação para o professor

O arquivo `prisma/schema.prisma` já contém o modelo `Produto`. Se sua proposta é que os alunos construam o modelo, você pode:

- apagar `prisma/schema.prisma` antes de passar; ou
- manter o arquivo, mas remover o bloco `model Produto`.

Boa aula! :)

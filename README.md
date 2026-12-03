# 🎮 API Loja de Games

API REST para gerenciar o catálogo e o estoque de uma loja de games.

![Node.js](https://img.shields.io/badge/Node.js-339933?logo=nodedotjs&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express_5-000000?logo=express&logoColor=white)
![Prisma](https://img.shields.io/badge/Prisma_7-2D3748?logo=prisma&logoColor=white)
![MySQL](https://img.shields.io/badge/MySQL-4479A1?logo=mysql&logoColor=white)

##  Funcionalidades

- Cadastro, consulta, atualização e remoção de jogos
- Busca por título, filtros, ordenação e paginação
- Estatísticas do estoque
- Documentação interativa com Swagger
- Testes de requisições com Postman

## Como rodar

**Pré-requisitos:** Node.js e MySQL em execução.

1. Instale as dependências (dentro da pasta do projeto):
   ```bash
   npm install
   ```
2. Copie `.env.example` para `.env` e ajuste usuário, senha e porta no `DATABASE_URL`.
3. Crie o banco e as tabelas:
   ```bash
   npx prisma migrate deploy
   ```
4. Insira os dados de exemplo (apaga os jogos já cadastrados):
   ```bash
   npx prisma db seed
   ```
5. Inicie o servidor:
   ```bash
   npm run dev
   ```
   Ou, para a versão compilada: `npm run build` e `npm start`.

- API: http://localhost:3000/jogos
- Swagger: http://localhost:3000/docs

## 🕹️ Rotas

| Método | Rota | Descrição | Sucesso |
|---|---|---|---|
| `GET` | `/jogos` | Lista os jogos | 200 |
| `POST` | `/jogos` | Cadastra um jogo | 201 |
| `GET` | `/jogos/estatisticas` | Total de jogos e valor em estoque | 200 |
| `GET` | `/jogos/:id` | Busca um jogo | 200 |
| `PUT` | `/jogos/:id` | Substitui um jogo | 200 |
| `PATCH` | `/jogos/:id` | Atualiza parte de um jogo | 200 |
| `DELETE` | `/jogos/:id` | Remove um jogo | 204 |
| `GET` | `/docs` | Documentação Swagger | 200 |

### Parâmetros da listagem

| Parâmetro | Descrição |
|---|---|
| `busca` | Parte do título |
| `plataforma` | Nome da plataforma |
| `precoMin`, `precoMax` | Faixa de preço |
| `emEstoque` | `true` ou `false` |
| `ordem` | `titulo`, `preco` ou `estoque` |
| `direcao` | `asc` ou `desc` |
| `pagina`, `limite` | Paginação (padrão 1 e 10; limite máximo 100) |

Exemplo: `/jogos?plataforma=PC&ordem=preco&direcao=desc`

### Exemplo de cadastro

```json
{
  "titulo": "Sea of Stars",
  "plataforma": "PC",
  "preco": 99.9,
  "dataLancamento": "2023-08-29",
  "estoque": 10
}
```

Os campos `ativo` e `descricao` são opcionais.

##  Regras de negócio

| Regra | Status |
|---|---|
| O preço deve ser maior que zero | 422 |
| O estoque deve ser um inteiro maior ou igual a zero | 422 |
| O título é único por plataforma | 409 |
| Jogo com estoque não pode ser removido | 409 |

Outros erros: `400` (requisição malformada), `404` (não encontrado), `405` (método não permitido) e `415` (corpo que não é JSON).

##  Estrutura

```
docs/       documentação OpenAPI
postman/    collection e environment
prisma/     schema, migrations e seed
src/
  config/         ambiente, banco e documentação
  rotas/          endereços da API
  controllers/    tradução do HTTP
  services/       regras de negócio
  repositorios/   acesso ao banco
  middlewares/    log, JSON, 404 e erros
  validacao/      validação dos dados
  tipos/          interfaces
  erros/          classes de erro
```

##  Testes no Postman

1. Importe os dois arquivos da pasta `postman/`.
2. Selecione o environment **Local**.
3. Rode `npx prisma db seed`, inicie o servidor e execute a collection no **Collection Runner**.

---

Projeto acadêmico desenvolvido por **Cecilia Dumer Margon**.
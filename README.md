# Event System — Backend (Node + TypeScript + Prisma)

API backend simples para um sistema de eventos, construída com **Node.js + Express + TypeScript** e **Prisma** conectada a um banco **Postgres** na nuvem (com Neon).

---

## Tecnologias

* Node.js
* Express
* TypeScript
* Prisma (ORM)
* PostgreSQL (Neon)
* Prettier (formatação)
* REST Client (`client.http`) para testes rápidos

---

## Estrutura de arquivos

```
src/
  ├─ server.ts        # ponto de entrada
prisma/
  ├─ schema.prisma
  └─ migrations/
client.http
.env.example
package.json
.prettierrc
.gitignore
```

---

## Instalação e execução (rápido)

1. Clone o repositório:

```bash
git clone https://github.com/ElielSf/event-system
cd event-system
```

2. Instale dependências:

```bash
npm install
```

3. Configure variáveis de ambiente
   Crie `.env` baseado no `.env.example`:

```env
DATABASE_URL="postgresql://usuario:senha@host:porta/dbname"
JWT_SECRET="chave_secreta"
PORT=numero_da_porta
```

4. Rode as migrations (gera as tabelas no banco):

```bash
npx prisma migrate dev --name init
```

> Observação: `prisma migrate dev` também roda `prisma generate`. Se preferir gerar manualmente: `npx prisma generate`.

5. Inicie o projeto:

```bash
npm run dev
```

6. Acesse a rota de teste:

Arquivo `client.http` (para usar com a extensão REST Client do VS Code):

```http
### Teste rota /test
GET http://localhost:3000/test
```

Basta abrir este arquivo no VS Code e clicar no botão `Send Request`.

---

## Observações finais

* A rota `/test` foi pensada apenas para validar se o servidor está configurado e rodando.
* Mantenha `.env` com credenciais do Neon apenas no ambiente de produção (não comitar essas credenciais).

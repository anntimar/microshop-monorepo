# MicroShop Monorepo (Full Microservices + Frontend)

Monorepo com **todos** os microserviços (users, catalog, cart, orders, payments), **API Gateway** e **frontend React** servido por **Nginx** com proxy para `/api`.

## Subir tudo com Docker Compose
Requisitos: Docker Desktop
```bash
docker compose up --build
```
Acesse:
- Frontend: http://localhost:5173
- Gateway:  http://localhost:8000  (responde "gateway alive")
- Serviços (docs Swagger):
  - Users:    http://localhost:8001/docs
  - Catalog:  http://localhost:8002/docs
  - Cart:     http://localhost:8003/docs
  - Orders:   http://localhost:8004/docs
  - Payments: http://localhost:8005/docs

## Fluxo de teste rápido (na interface)
1. Abra o **frontend** e clique em **"Popular exemplos"** na Home.
2. Adicione um produto ao carrinho.
3. Vá em **Checkout** e clique **"Criar pedido"**.
4. Deve aparecer `Pedido #X — status: paid — total R$ ...`.

## Importante (demo)
- Senha em texto plano (apenas demo). Para produção, implemente hash/salt e JWT.
- Carrinho em memória; em produção use Redis.
- Bancos SQLite por serviço; em produção use Postgres.

## Desenvolvimento local sem Docker (opcional)
- Suba cada serviço com `uvicorn` nas portas 8001..8005 e o gateway 8000.
- Rode o `vite dev` para o frontend (mas no monorepo usamos Nginx para proxy `/api`).

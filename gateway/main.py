# gateway/main.py
import os
from fastapi import FastAPI, Request
import httpx

USERS_URL    = os.getenv("USERS_URL",    "http://localhost:8001")
CATALOG_URL  = os.getenv("CATALOG_URL",  "http://localhost:8002")
CART_URL     = os.getenv("CART_URL",     "http://localhost:8003")
ORDERS_URL   = os.getenv("ORDERS_URL",   "http://localhost:8004")
PAYMENTS_URL = os.getenv("PAYMENTS_URL", "http://localhost:8005")

app = FastAPI(title="api-gateway", version="0.1.0")

# Mapa de rotas -> serviço
ROUTES = {
    "/api/users":        USERS_URL + "/users",
    "/api/auth/login":   USERS_URL + "/auth/login",
    "/api/products":     CATALOG_URL + "/products",
    "/api/cart":         CART_URL + "/cart",
    "/api/orders":       ORDERS_URL + "/orders",
}

@app.get("/")
def alive():
    return {"message": "gateway alive"}

@app.api_route("/{full_path:path}", methods=["GET","POST","PATCH","PUT","DELETE","OPTIONS","HEAD"])
async def proxy(full_path: str, request: Request):
    # Descobre o destino
    target = None
    for prefix, base in ROUTES.items():
        if request.url.path.startswith(prefix):
            suffix = request.url.path[len(prefix):]  # pode ser "" ou "/x"
            target = base + suffix
            break

    if not target:
        return {"message": "gateway alive", "path": full_path}

    method  = request.method
    params  = dict(request.query_params)
    body    = await request.body()

    # Copia cabeçalhos, removendo os problemáticos
    headers = dict(request.headers)
    headers.pop("host", None)
    headers.pop("content-length", None)
    headers.setdefault("accept", "application/json")

    # Requisição ao serviço destino
    try:
        async with httpx.AsyncClient(timeout=15) as client:
            resp = await client.request(method, target, params=params, content=body, headers=headers)
    except httpx.RequestError as e:
        return {"status_code": 502, "detail": f"gateway dependency error: {e}"}

    # Devolve JSON quando possível, senão corpo cru (evita 500 genérico)
    try:
        return resp.json()
    except Exception:
        return {"status_code": resp.status_code, "text": resp.text}

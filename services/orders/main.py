from fastapi import FastAPI, HTTPException
from sqlmodel import SQLModel, Field, Session, create_engine
from pydantic import BaseModel
import httpx, os

CATALOG_URL = os.getenv("CATALOG_URL", "http://catalog:8002")
CART_URL = os.getenv("CART_URL", "http://cart:8003")
PAYMENTS_URL = os.getenv("PAYMENTS_URL", "http://payments:8005")

app = FastAPI(title="orders-service", version="0.1.0")

class Order(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    user_id: int
    total: float
    status: str

engine = create_engine("sqlite:///./orders.db")
SQLModel.metadata.create_all(engine)

class CreateOrder(BaseModel):
    user_id: int

@app.post("/orders", response_model=dict)
def create_order(payload: CreateOrder):
    with httpx.Client() as client:
        cart = client.get(f"{CART_URL}/cart/{payload.user_id}").json().get("items", {})
        if not cart:
            raise HTTPException(status_code=400, detail="empty cart")
        total = 0.0
        for pid, qty in cart.items():
            r = client.get(f"{CATALOG_URL}/products/{pid}")
            if r.status_code != 200:
                raise HTTPException(status_code=400, detail=f"product {pid} not found")
            price = r.json()["price"]
            total += price * qty
        pay = client.post(f"{PAYMENTS_URL}/pay", json={"user_id": payload.user_id, "amount": total})
        status = "paid" if pay.status_code == 200 else "failed"

    with Session(engine) as session:
        o = Order(user_id=payload.user_id, total=total, status=status)
        session.add(o); session.commit(); session.refresh(o)
        return {"id": o.id, "user_id": o.user_id, "total": o.total, "status": o.status}

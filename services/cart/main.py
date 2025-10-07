from fastapi import FastAPI, HTTPException
from pydantic import BaseModel
from typing import Dict

app = FastAPI(title="cart-service", version="0.1.0")

CART: Dict[int, Dict[int, int]] = {}

class Item(BaseModel):
    product_id: int
    quantity: int

@app.post("/cart/{user_id}/items")
def add_item(user_id: int, item: Item):
    if item.quantity <= 0:
        raise HTTPException(status_code=400, detail="quantity must be > 0")
    CART.setdefault(user_id, {})
    CART[user_id][item.product_id] = CART[user_id].get(item.product_id, 0) + item.quantity
    return {"user_id": user_id, "items": CART[user_id]}

@app.get("/cart/{user_id}")
def get_cart(user_id: int):
    return {"user_id": user_id, "items": CART.get(user_id, {})}

@app.delete("/cart/{user_id}/items/{product_id}")
def remove_item(user_id: int, product_id: int):
    if user_id in CART and product_id in CART[user_id]:
        del CART[user_id][product_id]
    return {"user_id": user_id, "items": CART.get(user_id, {})}

@app.delete("/cart/{user_id}")
def clear_cart(user_id: int):
    CART[user_id] = {}
    return {"user_id": user_id, "items": {}}

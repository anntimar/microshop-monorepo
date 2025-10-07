from fastapi import FastAPI, HTTPException
from pydantic import BaseModel

app = FastAPI(title="payments-service", version="0.1.0")

class PayIn(BaseModel):
    user_id: int
    amount: float

@app.post("/pay", response_model=dict)
def pay(payload: PayIn):
    if payload.amount <= 0:
        raise HTTPException(status_code=400, detail="invalid amount")
    return {"ok": True, "transaction_id": f"tx-{payload.user_id}-{int(payload.amount*100)}"}

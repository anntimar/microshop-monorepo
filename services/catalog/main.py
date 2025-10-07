from fastapi import FastAPI, HTTPException
from sqlmodel import SQLModel, Field, Session, create_engine, select

app = FastAPI(title="catalog-service", version="0.1.0")

class Product(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    name: str
    description: str
    price: float
    stock: int

engine = create_engine("sqlite:///./catalog.db")
SQLModel.metadata.create_all(engine)

@app.post("/products", response_model=dict)
def create_product(p: Product):
    with Session(engine) as session:
        session.add(p); session.commit(); session.refresh(p)
        return p.model_dump()

@app.get("/products", response_model=list[dict])
def list_products():
    with Session(engine) as session:
        products = session.exec(select(Product)).all()
        return [p.model_dump() for p in products]

@app.get("/products/{pid}", response_model=dict)
def get_product(pid: int):
    with Session(engine) as session:
        p = session.get(Product, pid)
        if not p:
            raise HTTPException(status_code=404, detail="not found")
        return p.model_dump()

@app.patch("/products/{pid}/stock", response_model=dict)
def update_stock(pid: int, delta: int):
    with Session(engine) as session:
        p = session.get(Product, pid)
        if not p:
            raise HTTPException(status_code=404, detail="not found")
        p.stock += delta
        if p.stock < 0:
            raise HTTPException(status_code=400, detail="insufficient stock")
        session.add(p); session.commit()
        return p.model_dump()

from fastapi import FastAPI, HTTPException
from sqlmodel import SQLModel, Field, Session, create_engine, select
from pydantic import BaseModel

app = FastAPI(title="users-service", version="0.1.0")

class User(SQLModel, table=True):
    id: int | None = Field(default=None, primary_key=True)
    name: str
    email: str
    password: str  # demo only

engine = create_engine("sqlite:///./users.db")
SQLModel.metadata.create_all(engine)

class CreateUser(BaseModel):
    name: str
    email: str
    password: str

@app.post("/users", response_model=dict)
def create_user(payload: CreateUser):
    with Session(engine) as session:
        exists = session.exec(select(User).where(User.email==payload.email)).first()
        if exists:
            raise HTTPException(status_code=400, detail="email already registered")
        u = User(name=payload.name, email=payload.email, password=payload.password)
        session.add(u); session.commit(); session.refresh(u)
        return {"id": u.id, "name": u.name, "email": u.email}

@app.get("/users/{user_id}", response_model=dict)
def get_user(user_id: int):
    with Session(engine) as session:
        u = session.get(User, user_id)
        if not u:
            raise HTTPException(status_code=404, detail="not found")
        return {"id": u.id, "name": u.name, "email": u.email}

class LoginPayload(BaseModel):
    email: str
    password: str

@app.post("/auth/login", response_model=dict)
def login(payload: LoginPayload):
    with Session(engine) as session:
        u = session.exec(select(User).where(User.email==payload.email)).first()
        if not u or u.password != payload.password:
            raise HTTPException(status_code=401, detail="invalid credentials")
        return {"token": f"demo-token-{u.id}", "user": {"id": u.id, "name": u.name, "email": u.email}}

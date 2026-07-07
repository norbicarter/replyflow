from fastapi import FastAPI

from app.core.database import Base, engine

# IMPORT MODELI
from app.models.user import User
from app.models.allegro_account import AllegroAccount

Base.metadata.create_all(bind=engine)

app = FastAPI(
    title="ReplyFlow API",
    version="0.1.0",
)


@app.get("/")
def root():
    return {
        "application": "ReplyFlow",
        "status": "online",
    }


@app.get("/api/health")
def health():
    return {
        "status": "ok",
    }
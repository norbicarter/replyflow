from fastapi import FastAPI

from app.routers.accounts import router as accounts_router
from app.routers.allegro import router as allegro_router

app = FastAPI(
    title="MarketHelp API",
    version="0.1.0",
)

# Routers
app.include_router(accounts_router)
app.include_router(allegro_router)


@app.get("/")
def root():
    return {
        "application": "MarketHelp",
        "version": "0.1.0",
        "status": "online",
    }


@app.get("/api/health")
def health():
    return {
        "status": "ok",
    }
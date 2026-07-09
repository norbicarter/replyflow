from fastapi import APIRouter

from app.integrations.allegro.client import get_authorization_url

router = APIRouter(
    prefix="/api/allegro",
    tags=["Allegro"],
)


@router.get("/login")
def login():
    return {
        "authorization_url": get_authorization_url()
    }
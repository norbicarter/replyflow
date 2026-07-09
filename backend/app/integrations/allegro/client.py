from urllib.parse import urlencode

from app.core.config import settings


ALLEGRO_AUTH_URL = "https://allegro.pl/auth/oauth/authorize"


def get_authorization_url() -> str:
    params = {
        "response_type": "code",
        "client_id": settings.ALLEGRO_CLIENT_ID,
        "redirect_uri": settings.ALLEGRO_REDIRECT_URI,
    }

    return f"{ALLEGRO_AUTH_URL}?{urlencode(params)}"
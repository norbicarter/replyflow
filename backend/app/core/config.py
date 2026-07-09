from pydantic_settings import BaseSettings, SettingsConfigDict


class Settings(BaseSettings):
    DATABASE_URL: str

    SECRET_KEY: str
    ALGORITHM: str

    ALLEGRO_CLIENT_ID: str = ""
    ALLEGRO_CLIENT_SECRET: str = ""
    ALLEGRO_REDIRECT_URI: str = ""

    model_config = SettingsConfigDict(
        env_file=".env",
        extra="ignore",
    )


settings = Settings()
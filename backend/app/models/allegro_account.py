from sqlalchemy import Boolean, String
from sqlalchemy.orm import Mapped, mapped_column

from app.models.base import BaseModel


class AllegroAccount(BaseModel):
    __tablename__ = "allegro_accounts"

    id: Mapped[int] = mapped_column(
        primary_key=True,
    )

    login: Mapped[str] = mapped_column(
        String(100),
        unique=True,
        index=True,
    )

    name: Mapped[str] = mapped_column(
        String(150),
    )

    active: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
    )

    access_token: Mapped[str | None] = mapped_column(
        String,
        nullable=True,
    )

    refresh_token: Mapped[str | None] = mapped_column(
        String,
        nullable=True,
    )

    token_expires_at: Mapped[str | None] = mapped_column(
        String,
        nullable=True,
    )
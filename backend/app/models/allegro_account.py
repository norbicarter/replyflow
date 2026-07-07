from datetime import datetime

from sqlalchemy import Boolean, DateTime, ForeignKey, String
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.models.base import BaseModel


class AllegroAccount(BaseModel):
    __tablename__ = "allegro_accounts"

    id: Mapped[int] = mapped_column(primary_key=True)

    user_id: Mapped[int] = mapped_column(
        ForeignKey("users.id")
    )

    login: Mapped[str] = mapped_column(
        String(100),
        index=True,
    )

    access_token: Mapped[str] = mapped_column(String)

    refresh_token: Mapped[str] = mapped_column(String)

    expires_at: Mapped[datetime] = mapped_column(
        DateTime(timezone=True)
    )

    active: Mapped[bool] = mapped_column(
        Boolean,
        default=True,
    )

    user = relationship(
        "User",
        back_populates="allegro_accounts",
    )
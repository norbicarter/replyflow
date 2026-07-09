from sqlalchemy.orm import Session

from app.models.allegro_account import AllegroAccount


def get_accounts(db: Session) -> list[AllegroAccount]:
    return db.query(AllegroAccount).all()
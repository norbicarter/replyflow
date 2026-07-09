from fastapi import APIRouter

from app.schemas.account import AccountResponse

router = APIRouter(
    prefix="/api/accounts",
    tags=["Accounts"],
)


@router.get("", response_model=list[AccountResponse])
def get_accounts():
    return [
        AccountResponse(
            id=1,
            login="markethelp_pl",
            name="Sklep główny",
            active=True,
        ),
        AccountResponse(
            id=2,
            login="konto_test",
            name="Konto testowe",
            active=False,
        ),
    ]
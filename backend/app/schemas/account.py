from pydantic import BaseModel


class AccountResponse(BaseModel):
    id: int
    login: str
    name: str
    active: bool

    class Config:
        from_attributes = True
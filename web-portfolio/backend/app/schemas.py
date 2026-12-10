from pydantic import BaseModel


class LoginRequest(BaseModel):
    login_id: str
    password: str

class UserMeResponse(BaseModel):
    login_id: str
    company_name: str | None = None

class TokenResponse(BaseModel):
    access_token: str
    token_type: str

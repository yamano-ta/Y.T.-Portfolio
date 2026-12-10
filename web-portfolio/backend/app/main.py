import inspect
from typing import Annotated

import jwt
from fastapi import Depends, FastAPI, HTTPException, Request, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import JSONResponse
from mangum import Mangum
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.logger import logger
from app.models import Account
from app.routers import auth
from app.schemas import UserMeResponse

from . import constants

# 環境判定
is_production = settings.ENV == "prod"

# FastAPIアプリケーション初期化(環境次第でアクセス先を制限)
app = FastAPI(title=constants.APP_TITLE,
    docs_url=None if is_production else "/docs",
    redoc_url=None if is_production else "/redoc",
    openapi_url=None if is_production else "/openapi.json",
    )

# CORS(フロントエンド連携)設定
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.exception_handler(Exception)
async def global_exception_handler(request: Request, exc: Exception):
    logger.error(
        f"システムエラー: {request.method} {request.url.path} - {exc}",
        exc_info=True,
    )

    return JSONResponse(
        status_code=500,
        content={"detail": "サーバー内部でエラーが発生しました。時間をおいて再度お試しください。"},
    )

# 作成した認証ルーター（/auth/login など）をメインアプリに組み込む
app.include_router(auth.router)


# =========================================================================
# ログイン済みユーザー検証・取得
# =========================================================================
def get_current_account(
    token: Annotated[str, Depends(auth.oauth2_scheme)],
    db: Annotated[Session, Depends(get_db)],
) -> Account:

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理開始")
    
    """
    リクエストに含まれるJWTトークンを検証、ログイン中の有効なAccount情報を返す
    ログイン必須のAPIには、この関数を Depends() で組み込んで保護
    """
    # トークンが不正・期限切れの場合に返す共通の401エラー
    credentials_exception = HTTPException(
        status_code=status.HTTP_401_UNAUTHORIZED,
        detail="認証トークンが無効または期限切れです",
        headers={"WWW-Authenticate": "Bearer"},
    )

    try:
        # トークンの電子署名検証、中身（ペイロード）取り出し
        payload = jwt.decode(
            token, settings.JWT_SECRET_KEY, algorithms=[settings.ALGORITHM]
        )
        # 2. トークン発行時に埋め込んだログインID（sub）を取得
        login_id: str | None = payload.get("sub")
        if login_id is None:
            raise credentials_exception
    except jwt.PyJWTError as err:
        # 改ざんや有効期限切れの場合はエラー
        logger.error(f"ユーザー検証失敗: {err}")
        raise credentials_exception from err

    # ログインIDが有効なアカウントか確認
    account = (
        db.query(Account)
        .filter(Account.login_id == login_id, Account.delete_flag == 0)
        .first()
    )
    if account is None:
        raise credentials_exception

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理正常終了")

    return account


# =========================================================================
# 動作確認(アカウント情報確認)用APIエンドポイント
# =========================================================================
@app.get("/users/me", response_model=UserMeResponse)
def read_users_me(
    current_account: Annotated[Account, Depends(get_current_account)],
):
    
    """
    ログインしている本人だけがアクセスできるマイページ用テストAPI。
    get_current_account を通過できた場合のみ、アカウント情報を返します。
    """

    return UserMeResponse(
        login_id=current_account.login_id,
        company_name=current_account.company_name,
    )

# AWS Lambda用ハンドラー
handler = Mangum(app)

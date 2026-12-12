# from datetime import UTC, datetime, timedelta
import base64
import hashlib
import hmac
import inspect
import struct
from datetime import datetime, timedelta
from typing import Annotated
from zoneinfo import ZoneInfo

import jwt
from fastapi import APIRouter, Depends, HTTPException, Request, status
from fastapi.security import OAuth2PasswordBearer, OAuth2PasswordRequestForm
from sqlalchemy.orm import Session

from app.config import settings
from app.database import get_db
from app.logger import logger
from app.models import Account, AccountLock, LoginLog
from app.schemas import TokenResponse

# ルーター
router = APIRouter(prefix="/auth", tags=["auth"])

# FastAPIの自動ドキュメント(/docs)で「Authorize」ボタンを機能させるための設定
oauth2_scheme = OAuth2PasswordBearer(tokenUrl="auth/login")

# アカウントロックの閾値設定（5回連続失敗で15分間ロック）
MAX_FAILED_ATTEMPTS = 5
LOCK_DURATION_MINUTES = 15

ERROE_MESSAGE = "ログインできませんでした。ID・パスワードをご確認いただくか、しばらく時間をおいてから再度お試しください。"


def verify_aspnet_v3_password(plain_password: str, hashed_password: str) -> bool:
    """
    C# PasswordHasherV3形式のハッシュ検証
    """

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理開始")

    try:
        decoded = base64.b64decode(hashed_password)

        # V3形式の先頭1バイトが「0x01」かつ、ヘッダー(13バイト)以上
        if len(decoded) < 13 or decoded[0] != 0x01:
            return False

        # バイナリの先頭1〜13バイト目からハッシュ種類、ストレッチング回数、ソルト長取り出し
        prf, iter_count, salt_len = struct.unpack(">III", decoded[1:13])

        # ソルトと、ハッシュ本体切り出し
        salt = decoded[13 : 13 + salt_len]
        expected_subkey = decoded[13 + salt_len :]

        # ハッシュ種類特定(C#の番号: 0=SHA1, 1=SHA256, 2=SHA512)
        prf_map = {0: "sha1", 1: "sha256", 2: "sha512"}
        hash_name = prf_map.get(prf)
        if not hash_name or len(salt) != salt_len or len(expected_subkey) == 0:
            return False

        # DBと同条件でハッシュ化
        actual_subkey = hashlib.pbkdf2_hmac(
            hash_name,
            plain_password.encode("utf-8"),
            salt,
            iter_count,
            dklen=len(expected_subkey),
        )

        logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理正常終了")

        # DBのハッシュ化パスワードと比較
        return hmac.compare_digest(actual_subkey, expected_subkey)
    
    except (ValueError, struct.error, TypeError) as err:
        logger.error(f"ハッシュ検証失敗: {err}")
        return False


def create_access_token(data: dict) -> str:
    """
    JWTアクセストークン生成
    """

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理開始")

    to_encode = data.copy()
    expire = datetime.now(ZoneInfo("Asia/Tokyo")) + timedelta(
        minutes=settings.ACCESS_TOKEN_EXPIRE_MINUTES
    )
    to_encode.update({"exp": expire})

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理正常終了")

    return jwt.encode(
        to_encode, settings.JWT_SECRET_KEY, algorithm=settings.ALGORITHM
    )


def record_login_log(
    db: Session,
    account_id: int | None,
    input_login_id: str,
    status_code: int,
    request: Request,
) -> None:
    """
    ログイン履歴保存ヘルパー
    """

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理開始")

    # AWSのロードバランサーやNginx等を経由している場合、元クライアントIP取得
    forwarded_for = request.headers.get("X-Forwarded-For")
    if forwarded_for:
        ip_address = [item.strip() for item in forwarded_for.split(",")]
    else:
        ip_address = request.client.host if request.client else "0.0.0.0"

    # アクセス元ブラウザ・OS情報取得
    user_agent = request.headers.get("user-agent")

    # ログデータ作成
    log_entry = LoginLog(
        account_id=account_id,
        input_login_id=input_login_id[:255],
        status=status_code,
        ip_address=ip_address[:45],
        user_agent=user_agent,
    )
    db.add(log_entry)
    db.commit()

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理正常終了")


def handle_failed_login(db: Session, account_id: int) -> None:
    """
    ログイン失敗時カウント更新およびロック状況確認
    """

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理開始")

    now = datetime.now(ZoneInfo("Asia/Tokyo")).replace(tzinfo=None)

    # ロックデータ確認処理
    lock_record = (
        db.query(AccountLock)
        .filter(AccountLock.account_id == account_id)
        .first()
    )

    if lock_record:
        # ロック期限が過ぎていた場合、カウントリセット
        if lock_record.locked_until and lock_record.locked_until <= now:
            lock_record.failed_count = 1
            lock_record.locked_until = None
        else:
            # ロック期間中の場合、カウントを+1
            lock_record.failed_count += 1

        lock_record.last_failed_at = now

        # 失敗回数が上限に達した場合、ロック終了時刻を設定
        if lock_record.failed_count >= MAX_FAILED_ATTEMPTS:
            lock_record.locked_until = now + timedelta(minutes=LOCK_DURATION_MINUTES)
    else:
        # 初回の場合、ロックデータ作成
        new_lock = AccountLock(
            account_id=account_id,
            failed_count=1,
            locked_until=None,
            last_failed_at=now,
        )
        db.add(new_lock)

    db.commit()

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理正常終了")


def clear_account_lock(db: Session, account_id: int) -> None:
    """
    ログイン成功時アカウントロックデータ削除
    """

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理開始")

    lock_record = (
        db.query(AccountLock)
        .filter(AccountLock.account_id == account_id)
        .first()
    )
    if lock_record:
        db.delete(lock_record)
        db.commit()

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理正常終了")


@router.post("/login", response_model=TokenResponse)
def login(
    request: Request,
    form_data: Annotated[OAuth2PasswordRequestForm, Depends()],
    db: Annotated[Session, Depends(get_db)],
):
    """
    フロントエンドから送信されたIDとパスワードを検証・トークンを発行 (フォームデータ形式)
    """

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理開始")

    input_id = form_data.username

    # 有効なアカウント(削除されていない)取得
    account = (
        db.query(Account)
        .filter(
            Account.login_id == input_id,
            Account.delete_flag == 0,
        )
        .first()
    )

    # アカウントが存在しない場合
    if not account:
        logger.warning(f"ログイン失敗(アカウントが存在しない): login_id = '{account.login_id}'")
        record_login_log(
            db,
            account_id=None,
            input_login_id=input_id,
            status_code=0,
            request=request,
        )
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=ERROE_MESSAGE,
            headers={"WWW-Authenticate": "Bearer"},
        )

    # アカウントロック確認
    now = datetime.now(ZoneInfo("Asia/Tokyo")).replace(tzinfo=None)
    lock_record = (
        db.query(AccountLock)
        .filter(AccountLock.account_id == account.id)
        .first()
    )
    if lock_record and lock_record.locked_until and lock_record.locked_until > now:
        logger.warning(f"ログイン失敗(アカウントロック中): login_id = '{account.login_id}'")
        record_login_log(
            db,
            account_id=account.id,
            input_login_id=input_id,
            status_code=0,
            request=request,
        )
        raise HTTPException(
            status_code=status.HTTP_403_FORBIDDEN,
            detail=ERROE_MESSAGE,
        )

    # パスワード検証
    if not verify_aspnet_v3_password(form_data.password, account.password_hash):
        logger.warning(f"ログイン失敗(パスワード不一致): login_id = '{account.login_id}'")
        handle_failed_login(db, account.id)
        record_login_log(
            db,
            account_id=account.id,
            input_login_id=input_id,
            status_code=0,
            request=request,
        )
        raise HTTPException(
            status_code=status.HTTP_401_UNAUTHORIZED,
            detail=ERROE_MESSAGE,
            headers={"WWW-Authenticate": "Bearer"},
        )

    # 認証成功によるロック解除・成功ログ記録・JWT発行
    clear_account_lock(db, account.id)
    record_login_log(
        db,
        account_id=account.id,
        input_login_id=input_id,
        status_code=1,
        request=request,
    )

    logger.info(f"ログイン成功: login_id = '{account.login_id}'")

    access_token = create_access_token(data={"sub": account.login_id})

    logger.debug(f"関数 '{inspect.currentframe().f_code.co_name}' 処理正常終了")

    return TokenResponse(access_token=access_token, token_type="bearer")
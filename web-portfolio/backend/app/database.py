from sqlalchemy import create_engine
from sqlalchemy.orm import declarative_base, sessionmaker

from app.config import settings

# MySQLに接続するためのエンジンを作成
engine = create_engine(
    settings.DATABASE_URL,
    pool_pre_ping=True,  # 接続が切れていた場合自動再接続
    pool_recycle=3600    # 接続リフレッシュ時間(秒)
)

SessionLocal = sessionmaker(autocommit=False, autoflush=False, bind=engine)

Base = declarative_base()

def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()
        
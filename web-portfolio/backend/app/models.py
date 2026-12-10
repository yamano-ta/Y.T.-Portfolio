from sqlalchemy import CHAR, Column, DateTime, ForeignKey, Integer, String, Text
from sqlalchemy.sql import func

from app.database import Base


class Account(Base):
    __tablename__ = "m_account"

    id = Column(Integer, primary_key=True, autoincrement=True)
    company_name = Column(String(100), nullable=True)
    login_id = Column(String(50), nullable=False, unique=True)
    password_hash = Column(CHAR(84), nullable=False)
    delete_flag = Column(Integer, nullable=False, default=0)
    created_at = Column(DateTime, nullable=False, server_default=func.now())
    updated_at = Column(DateTime, nullable=False, server_default=func.now(), onupdate=func.now())


class LoginLog(Base):
    __tablename__ = "t_login_log"

    id = Column(Integer, primary_key=True, autoincrement=True)
    account_id = Column(Integer, ForeignKey("m_account.id"), nullable=True)
    input_login_id = Column(String(255), nullable=False)
    status = Column(Integer, nullable=False)
    ip_address = Column(String(45), nullable=False)
    user_agent = Column(Text, nullable=True)
    logged_at = Column(DateTime, nullable=False, server_default=func.now())


class AccountLock(Base):
    __tablename__ = "t_account_lock"

    account_id = Column(Integer, ForeignKey("m_account.id"), primary_key=True)
    failed_count = Column(Integer, nullable=False, default=1)
    locked_until = Column(DateTime, nullable=True)
    last_failed_at = Column(DateTime, nullable=False, server_default=func.now())
    created_at = Column(DateTime, nullable=False, server_default=func.now())
    updated_at = Column(DateTime, nullable=False, server_default=func.now(), onupdate=func.now())

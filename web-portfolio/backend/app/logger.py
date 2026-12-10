import logging
from datetime import datetime
from zoneinfo import ZoneInfo

from . import constants


class JSTFormatter(logging.Formatter):
    """
    ログ出力時刻を「Asia/Tokyo」に統一
    """

    def formatTime(self, record, datefmt=None):
        dt = datetime.fromtimestamp(record.created, tz=ZoneInfo("Asia/Tokyo"))
        if datefmt:
            return dt.strftime(datefmt)
        return dt.strftime("%Y-%m-%d %H:%M:%S.%f")[:-3]


def setup_logger() -> logging.Logger:
    """
    アプリケーション共通のロガーを初期化して返す関数
    """
    logger = logging.getLogger(constants.APP_TITLE)
    logger.setLevel(logging.DEBUG)

    # すでにハンドラが設定されている場合は重複出力を防ぐためそのまま返す
    if logger.handlers:
        return logger

    # 出力フォーマット設定
    formatter = JSTFormatter(
        fmt="[%(asctime)s] [%(levelname)s] [%(filename)s:%(lineno)d] %(message)s"
    )

    # コンソール出力設定
    console_handler = logging.StreamHandler()
    console_handler.setFormatter(formatter)

    # 作成し出力設定をロガーに追加
    logger.addHandler(console_handler)

    return logger


# 共通ロガー(記入例「from app.logger import logger」)
logger = setup_logger()

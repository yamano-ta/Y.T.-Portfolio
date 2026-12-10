import { ERROR_MESSAGES } from '../constants/errorMessages';

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

export class AuthError extends Error {
  constructor(
    message = ERROR_MESSAGES.LOGIN.AUTH_FAILED_01,
  ) {
    super(message);
    this.name = "AuthError";
  }
}

/**
 * 認証付きAPIリクエスト共通関数
 * @param endpoint APIのパス
 * @param options fetchオプション(method,body,headers...)
 */
export async function authFetch<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  // アクセストークン取得
  const token = localStorage.getItem("access_token");

  // リクエストヘッダー組み立て
  const headers = new Headers(options.headers);

  // ヘッダー名が「Content-Type」が存在しないかつ、options.bodyがFormDataオブジェクトでない場合
  // デフォルトヘッダー設定(FormData送信時はブラウザに任せるため除外)
  if (!headers.has("Content-Type") && !(options.body instanceof FormData)) {
    headers.set("Content-Type", "application/json");
  }

  // トークンが存在する場合、OAuth2/JWTルールに合わせてセット
  if (token) {
    headers.set("Authorization", `Bearer ${token}`);
  }

  // リクエスト送信
  const response = await fetch(`${API_URL}${endpoint}`, {
    ...options,
    headers,
  });

  // トークンの有効期限切れ、または不正なトークンの場合
  if (response.status === 401) {
    // トークン削除
    localStorage.removeItem("access_token");
    // 強制リダイレクト
    window.location.href = "/login?reason=expired";
    throw new AuthError();
  }

  // その他エラーハンドリング
  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(
      errorData.detail || `エラーが発生しました (${response.status})`,
    );
  }

  // 204 No Content(削除成功時などレスポンスボディが空の場合)
  if (response.status === 204) {
    return {} as T;
  }

  return response.json();
}

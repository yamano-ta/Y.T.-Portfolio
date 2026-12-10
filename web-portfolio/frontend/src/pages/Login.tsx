import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useNavigate, useSearchParams } from "react-router-dom";
import { loginSchema } from "../schemas/auth";
import type { LoginFormInputs } from "../schemas/auth";

import "../styles/pages/login.css";

import logoImg from "../assets/logo.svg";
import eyeImg from "../assets/eyes/eye.svg";
import eyeHiddenImg from "../assets/eyes/eye-hidden.svg";

import { ERROR_MESSAGES } from "../constants/errorMessages";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:8000";

function Login() {
  const navigate = useNavigate();

  /*URLパラメータ取得用*/
  const [searchParams] = useSearchParams();

  /*パスワード表示切替処理*/
  const [isPasswordVisible, setIsPasswordVisible] = useState<boolean>(false);

  /*認証エラーメッセージ保持用*/
  const [serverError, setServerError] = useState<string>(() => {
    if (searchParams.get("reason") === "expired") {
      window.history.replaceState(null, "", "/login");
      return ERROR_MESSAGES.LOGIN.AUTH_FAILED_01;
    }
    return "";
  });

  const togglePasswordVisibility = () => {
    setIsPasswordVisible((prevState) => !prevState);
  };

  /*入力エラー表示処理*/
  const {
    register,
    handleSubmit,
    trigger,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormInputs>({
    resolver: zodResolver(loginSchema),
    mode: "onBlur",
    reValidateMode: "onBlur",
  });

  const onSubmit = async (data: LoginFormInputs) => {
    setServerError("");

    try {
      // フォーム形式変換
      // ※OAuth2仕様に合わせて'username'キーに詰める
      const formBody = new URLSearchParams();
      formBody.append("username", data.loginid);
      formBody.append("password", data.password);

      const response = await fetch(`${API_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: formBody,
      });

      const result = await response.json();

      if (!response.ok) {
        // 401・403の場合、サーバー側エラーメッセージ表示
        setServerError(result.detail || ERROR_MESSAGES.LOGIN.AUTH_FAILED_02);
        return;
      }

      // JWTアクセストークンをブラウザに保存
      localStorage.setItem("access_token", result.access_token);

      /*console.log("送信データ:", data);*/

      // ログイン後のトップ画面へ遷移
      navigate("/");
    } catch {
      setServerError(ERROR_MESSAGES.LOGIN.AUTH_FAILED_03);
    }
  };

  return (
    <>
      <div className="background-gradient">
        <div className="login-page-size">
          <div className="login-block-setting">
            <div className="login-logoandtitle-position mt-9">
              <img
                src={logoImg}
                alt="ポートフォリオサイト"
                className="h-20 object-contain"
              />
            </div>
            <div className="login-logoandtitle-position">
              <h1 className="login-title-font-setting">Login</h1>
            </div>
            <form onSubmit={handleSubmit(onSubmit)}>
              <div className="my-3 mx-11">
                <p className="login-error-message">
                  {serverError ? serverError : "\u00A0"}
                </p>
              </div>
              <div className="login-textbox-size mx-auto mb-2">
                <input
                  className="login-textbox-setting login-loginid-textbox-setting"
                  type="text"
                  {...register("loginid")}
                  placeholder="ログインID"
                  onKeyDown={(e) => {
                    if (e.key === "Enter") {
                      e.preventDefault();
                      trigger("loginid");
                    }
                  }}
                />
                <p className="login-error-message">
                  {errors.loginid ? errors.loginid.message : "\u00A0"}
                </p>
              </div>
              <div className="login-textbox-size mx-auto mb-4">
                <div className="login-password-block-setting">
                  <input
                    className="login-textbox-setting login-password-textbox-setting"
                    type={isPasswordVisible ? "text" : "password"}
                    {...register("password")}
                    placeholder="パスワード"
                    autoComplete="current-password"
                  />
                  <button
                    type="button"
                    onClick={togglePasswordVisibility}
                    aria-label={
                      isPasswordVisible ? "パスワード表示" : "パスワード非表示"
                    }
                    className="login-eyebutton-setting"
                  >
                    <img
                      className="login-eyeimg-size"
                      src={isPasswordVisible ? eyeImg : eyeHiddenImg}
                      alt="パスワード表示・非表示用ボタン"
                    ></img>
                  </button>
                </div>
                <p className="login-error-message">
                  {errors.password ? errors.password.message : "\u00A0"}
                </p>
              </div>
              <div>
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="login-button-setting button-setting"
                >
                  {isSubmitting ? "ログイン中..." : "ログイン"}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </>
  );
}

export default Login;

import React, { useEffect, useState } from "react";
import { authFetch, AuthError } from "../api/client";
import { UserContext, type UserInfo } from "./UserContext";

export const UserProvider = ({ children }: { children: React.ReactNode }) => {
  const [user, setUser] = useState<UserInfo | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [errorMessage, setErrorMessage] = useState<string>("");

  useEffect(() => {
    const fetchUserInfo = async () => {
      try {
        const data = await authFetch<UserInfo>("/users/me");
        setUser(data);
        setIsLoading(false);
      } catch (error) {
        if (!(error instanceof AuthError)) {
          setErrorMessage(
            error instanceof Error
              ? error.message
              : "ユーザー情報の取得に失敗しました。しばらく時間をおいてから再度お試しください。",
          );
          setIsLoading(false);
        }
      }
    };
    fetchUserInfo();
  }, []);

  return (
    <UserContext.Provider value={{ user, isLoading, errorMessage }}>
      {children}
    </UserContext.Provider>
  );
};

import { createContext, useContext } from "react";

export interface UserInfo {
  company_name: string | null;
  login_id: string;
}

interface UserContextType {
  user: UserInfo | null;
  isLoading: boolean;
  errorMessage: string;
}

export const UserContext = createContext<UserContextType | undefined>(undefined);

export const useUser = () => {
  const context = useContext(UserContext);
  if (!context) {
    throw new Error("'useUser'が'UserProvider'の外で使用されています。");
  }
  return context;
};
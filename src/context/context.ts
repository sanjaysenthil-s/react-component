import { createContext } from "react";

interface UserContextType {
  isLogged: boolean;
  handleLogin: () => void;
}

export const UserContext = createContext<UserContextType | null>(null);

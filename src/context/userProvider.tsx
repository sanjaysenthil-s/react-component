import { useState, type ReactNode } from "react";
import { UserContext } from "./context";

const UserProvider = ({ children }: { children: ReactNode }) => {
  const [isLogged, setIsLogged] = useState<boolean>(false);
  const handleLogin = () => {
    setIsLogged((prev) => !prev);
  };
  return (
    <UserContext.Provider value={{ isLogged, handleLogin }}>
      {children}
    </UserContext.Provider>
  );
};

export { UserContext, UserProvider };

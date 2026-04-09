"use client";

import {
  createContext,
  ReactNode,
  useContext,
  useState,
  useEffect,
} from "react";

type User = {
  name: string;
  email: string;
  cnic: number;
  mobile: number;
};

type AuthContextType = {
  user: User | null;
  token: string | null;
  setUser: (user: User, token?: string) => void;
  login: (data: User, token?: string) => void;
};

const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [userData, setUserData] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    const storedToken = localStorage.getItem("token");
    if (storedUser) setUserData(JSON.parse(storedUser));
    if (storedToken) setToken(storedToken);
  }, []);
  const setUser = (user: User, token?: string) => {
    setUserData(user);
    localStorage.setItem("user", JSON.stringify(user));

    if (token) {
      setToken(token);
      localStorage.setItem("token", token);
    }
  };
  const login = (data: User, token?: string) => {
    setUser(data, token);
  };

  return (
    <AuthContext.Provider value={{ user: userData, token, setUser, login }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error("useAuth should be used within AuthProvider");
  return context;
};

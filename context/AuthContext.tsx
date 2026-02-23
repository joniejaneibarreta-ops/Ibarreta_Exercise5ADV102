import React, { createContext, useContext, useState } from "react";

type User = {
  email: string;
  password: string;
};

type AuthContextType = {
  registeredUser: User | null;
  register: (email: string, password: string) => void;
  login: (email: string, password: string) => boolean;
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: React.ReactNode }) => {
  const [registeredUser, setRegisteredUser] = useState<User | null>(null);

  const register = (email: string, password: string) => {
    setRegisteredUser({ email, password });
  };

  const login = (email: string, password: string) => {
    if (!registeredUser) return false;
    return (
      email === registeredUser.email && password === registeredUser.password
    );
  };

  return (
    <AuthContext.Provider value={{ registeredUser, register, login }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside AuthProvider");
  }
  return context;
};

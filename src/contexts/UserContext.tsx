"use client";
import { createContext, useContext, useState } from "react";

export type User = { user_id: string; username?: string; email?: string; name: string; role?: string; avatar_url?: string | null };

type UserContextType = {
  user: User | null;
  updateUser: (data: Partial<User>) => void;
};

const UserContext = createContext<UserContextType | null>(null);

export function UserProvider({ user: initialUser, children }: { user: User; children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(initialUser);

  function updateUser(data: Partial<User>) {
    setUser((prev) => prev ? { ...prev, ...data } : prev);
  }

  return <UserContext.Provider value={{ user, updateUser }}>{children}</UserContext.Provider>;
}

export function useUser() {
  return useContext(UserContext)?.user ?? null;
}

export function useUpdateUser() {
  return useContext(UserContext)?.updateUser;
}
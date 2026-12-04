import { create } from "zustand";
import { persist } from "zustand/middleware";

interface AuthStore {
  emailToConfirm: string | null;
  setEmailToConfirm: (email: string | null) => void;
}

export const useAuthStore = create<AuthStore>()(
  persist(
    (set) => ({
      emailToConfirm: null,
      setEmailToConfirm: (email) => set({ emailToConfirm: email }),
    }),
    {
      name: "auth-store",
    }
  )
);

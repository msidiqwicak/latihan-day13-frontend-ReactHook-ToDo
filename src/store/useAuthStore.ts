import { create } from "zustand";

interface AuthState {
  email: string;
  isLoggedIn: boolean;
  signIn: (email: string) => void;
  signOut: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  email: "",
  isLoggedIn: false,
  signIn: (email: string) => set({ email, isLoggedIn: true }),
  signOut: () => set({ email: "", isLoggedIn: false }),
}));

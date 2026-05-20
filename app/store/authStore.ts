import { create } from "zustand";

export const useAuthStore = create((set) => ({
  user: null,
  isAuthenticated: false,

  login: (userData:any) =>
    set({ user: userData, isAuthenticated: true }),

  logout: () =>
    set({ user: null, isAuthenticated: false }),
}));

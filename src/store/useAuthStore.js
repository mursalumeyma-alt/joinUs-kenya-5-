import { create } from "zustand";

// Deliberately has zero dependency on Convex or React here — this store
// only knows about "a token." Whatever obtains the real token (Convex
// Auth's useAuthToken() hook, see chat explanation) is responsible for
// calling login()/logout(); this file doesn't import @convex-dev/auth.
const STORAGE_KEY = "joinus_auth_token";

function readStoredToken() {
  if (typeof window === "undefined") return null; // defensive, not strictly needed under Vite
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null; // e.g. localStorage disabled/blocked — fail closed, not crash
  }
}

function writeStoredToken(token) {
  try {
    if (token) window.localStorage.setItem(STORAGE_KEY, token);
    else window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // ignore — storage being unavailable shouldn't break the app
  }
}

export const useAuthStore = create((set) => ({
  // Restored synchronously the moment this module is first imported —
  // i.e. on app load — so there's no separate "restore" call needed
  // elsewhere. This is what satisfies "token is restored after refresh."
  token: readStoredToken(),
  isAuthenticated: readStoredToken() !== null,

  login: (token) => {
    writeStoredToken(token);
    set({ token, isAuthenticated: token !== null });
  },

  logout: () => {
    writeStoredToken(null);
    set({ token: null, isAuthenticated: false });
  },
}));
// src/stores/auth.ts
import { create } from "zustand"

type User = {
  username: string
  email: string
}

type AuthState = {
  user: User | null
  hydrated: boolean
  logout: () => void
  hydrate: () => void
}


export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  hydrated: false,

  hydrate: async () => {
    try {
    const res = await fetch(
      `${import.meta.env.VITE_API_URL}/users/me`,
      {
        credentials: "include",
      }
    );

    if (!res.ok) {
      set({ user: null, hydrated: true });
      return;
    }

    const user = await res.json();

    set({
      user,
      hydrated: true,
    });
  } catch {
    set({ user: null, hydrated: true });
  }
  },

  logout: async () => {
    await fetch(`${import.meta.env.VITE_API_URL}/auth/logout`, {
      method: 'POST',
      credentials: 'include',
    });
  },
}))

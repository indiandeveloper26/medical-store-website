"use client";

import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

const useAuthStore = create(
  persist(
    (set) => ({
      admin: null,
      isLoggedIn: false,

      setAdmin: (admin) =>
        set({
          admin,
          isLoggedIn: true,
        }),

      logout: () =>
        set({
          admin: null,
          isLoggedIn: false,
        }),
    }),
    {
      name: "admin-auth-storage",
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export default useAuthStore;
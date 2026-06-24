import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { SessionSummary, UserProfile } from "@/types";
import { SESSIONS } from "@/lib/mockData";

interface AppState {
  user: UserProfile | null;
  sessions: SessionSummary[];
  login: (user: UserProfile) => void;
  logout: () => void;
  addSession: (s: SessionSummary) => void;
}

export const useAppStore = create<AppState>()(
  persist(
    (set) => ({
      user: null,
      sessions: SESSIONS,
      login: (user) => set({ user }),
      logout: () => set({ user: null }),
      addSession: (s) => set((st) => ({ sessions: [s, ...st.sessions] })),
    }),
    { name: "posefit-store" },
  ),
);

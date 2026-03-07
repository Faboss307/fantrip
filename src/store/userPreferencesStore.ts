import { create } from 'zustand'
import { persist } from 'zustand/middleware'

interface UserPreferencesState {
  maxFlightHours: number
  maxBudget: number
  preferredLeagues: number[]
  setMaxFlightHours: (hours: number) => void
  setMaxBudget: (budget: number) => void
  setPreferredLeagues: (leagues: number[]) => void
}

export const useUserPreferencesStore = create<UserPreferencesState>()(
  persist(
    set => ({
      maxFlightHours: 3,
      maxBudget: 500,
      preferredLeagues: [],
      setMaxFlightHours: maxFlightHours => set({ maxFlightHours }),
      setMaxBudget: maxBudget => set({ maxBudget }),
      setPreferredLeagues: preferredLeagues => set({ preferredLeagues }),
    }),
    {
      name: 'fantrip-preferences',
    },
  ),
)

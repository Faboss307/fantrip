import { create } from 'zustand'

interface SearchState {
  city: string
  startDate: string
  endDate: string
  setCity: (city: string) => void
  setDateRange: (startDate: string, endDate: string) => void
  reset: () => void
}

const initialState = {
  city: '',
  startDate: '',
  endDate: '',
}

export const useSearchStore = create<SearchState>(set => ({
  ...initialState,
  setCity: city => set({ city }),
  setDateRange: (startDate, endDate) => set({ startDate, endDate }),
  reset: () => set(initialState),
}))

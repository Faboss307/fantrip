import { useQuery } from '@tanstack/react-query'
import type { HighlightWeekend } from '../types/game.types'

// Platzhalter – wird in Task 2.2 implementiert
async function fetchHighlightWeekends(): Promise<HighlightWeekend[]> {
  return []
}

export function useHighlightWeekends() {
  return useQuery({
    queryKey: ['highlight-weekends'],
    queryFn: fetchHighlightWeekends,
  })
}

import { useQuery } from '@tanstack/react-query'
import type { Game } from '../types/game.types'

// Platzhalter – wird in Task 1.4 (API-Football Integration) implementiert
async function fetchGamesByCity(_city: string, _startDate: string, _endDate: string): Promise<Game[]> {
  return []
}

export function useGames(city: string, startDate: string, endDate: string) {
  return useQuery({
    queryKey: ['games', city, startDate, endDate],
    queryFn: () => fetchGamesByCity(city, startDate, endDate),
    enabled: city.length > 0 && startDate.length > 0,
  })
}

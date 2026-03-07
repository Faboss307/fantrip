import axios from 'axios'
import type { Game } from '../types/game.types'

const BASE_URL = 'https://v3.football.api-sports.io'

const apiFootball = axios.create({
  baseURL: BASE_URL,
  headers: {
    'x-rapidapi-key': import.meta.env.VITE_API_FOOTBALL_KEY,
    'x-rapidapi-host': 'v3.football.api-sports.io',
  },
})

export const TRACKED_LEAGUES = [
  { id: 39,  name: 'Premier League',   country: 'England', tier: 1 },
  { id: 40,  name: 'Championship',     country: 'England', tier: 2 },
  { id: 78,  name: 'Bundesliga',       country: 'Germany', tier: 1 },
  { id: 79,  name: '2. Bundesliga',    country: 'Germany', tier: 2 },
  { id: 140, name: 'La Liga',          country: 'Spain',   tier: 1 },
  { id: 135, name: 'Serie A',          country: 'Italy',   tier: 1 },
  { id: 61,  name: 'Ligue 1',          country: 'France',  tier: 1 },
  { id: 2,   name: 'Champions League', country: 'Europe',  tier: 0 },
  { id: 3,   name: 'Europa League',    country: 'Europe',  tier: 0 },
] as const

// Spiele nach Datum und Liga abrufen
export async function fetchGamesByLeagueAndDate(
  leagueId: number,
  date: string,
  season: number,
): Promise<Game[]> {
  try {
    const response = await apiFootball.get<{ response: unknown[] }>('/fixtures', {
      params: { league: leagueId, date, season },
    })
    // TODO: Mapping von API-Response zu Game-Typ implementieren
    console.info(`${response.data.response.length} Spiele geladen fuer Liga ${leagueId}`)
    return []
  } catch (error) {
    console.error('Fehler beim Abrufen der Spiele von API-Football:', error)
    throw new Error('GAMES_FETCH_FAILED')
  }
}

export default apiFootball

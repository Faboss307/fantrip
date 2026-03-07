export interface Stadium {
  name: string
  lat: number
  lng: number
}

export interface League {
  id: number
  name: string
  country: string
  tier: number
}

export interface Game {
  id: number
  homeTeam: string
  homeTeamId: number
  awayTeam: string
  awayTeamId: number
  kickoff: Date
  stadium: Stadium
  city: string
  country: string
  league: League
  leagueTier: number
  isDerby: boolean
  isCup: boolean
  highlightScore: number
}

export interface HighlightWeekend {
  id: string
  city: string
  country: string
  startDate: Date
  endDate: Date
  highlightScore: number
  gameCount: number
  games: Game[]
  description?: string
}

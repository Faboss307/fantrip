// API-Football Response-Typen
export interface ApiFootballFixture {
  fixture: {
    id: number
    date: string
    venue: {
      name: string | null
      city: string | null
    }
    status: {
      short: string
    }
  }
  league: {
    id: number
    name: string
    country: string
  }
  teams: {
    home: { id: number; name: string }
    away: { id: number; name: string }
  }
}

export interface ApiFootballResponse<T> {
  response: T[]
  results: number
  errors: string[]
}

// Generischer API-Fehler
export class AppError extends Error {
  constructor(
    public readonly code: string,
    public readonly originalError?: unknown,
  ) {
    super(code)
    this.name = 'AppError'
  }
}

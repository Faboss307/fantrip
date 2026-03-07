import { describe, it, expect } from 'vitest'
import { calculateHighlightScore } from '../../src/services/highlight-calculator'
import type { Game } from '../../src/types/game.types'

function makeGame(overrides: Partial<Game> = {}): Game {
  return {
    id: 1,
    homeTeam: 'Arsenal',
    homeTeamId: 42,
    awayTeam: 'Chelsea',
    awayTeamId: 49,
    kickoff: new Date('2024-03-16T15:00:00Z'),
    stadium: { name: 'Emirates Stadium', lat: 51.5549, lng: -0.1084 },
    city: 'London',
    country: 'England',
    league: { id: 39, name: 'Premier League', country: 'England', tier: 1 },
    leagueTier: 1,
    isDerby: false,
    isCup: false,
    highlightScore: 0,
    ...overrides,
  }
}

describe('calculateHighlightScore', () => {
  it('gibt 0 zurueck fuer leere Spielliste', () => {
    expect(calculateHighlightScore([])).toBe(0)
  })

  it('berechnet Basis-Score fuer ein Top-Liga-Spiel', () => {
    const games = [makeGame({ leagueTier: 1 })]
    // 1 Spiel * 10 + Top-Liga 10 = 20
    expect(calculateHighlightScore(games)).toBe(20)
  })

  it('gibt Derby-Bonus', () => {
    const games = [makeGame({ leagueTier: 1, isDerby: true })]
    // 10 (Spiel) + 10 (Liga) + 15 (Derby) = 35
    expect(calculateHighlightScore(games)).toBe(35)
  })

  it('gibt Dichte-Bonus bei 4+ Spielen', () => {
    const games = Array.from({ length: 4 }, (_, i) => makeGame({ id: i + 1, leagueTier: 1 }))
    // 4*10 (Spiele) + 4*10 (Liga) + 20 (Dichte-Bonus >=4) = 100, aber max 100
    expect(calculateHighlightScore(games)).toBe(100)
  })

  it('gibt Dichte-Bonus bei 6+ Spielen', () => {
    const games = Array.from({ length: 6 }, (_, i) => makeGame({ id: i + 1, leagueTier: 2 }))
    // 6*10 (Spiele) + 6*5 (2. Liga) + 20 (>=4) + 30 (>=6) = 60+30+20+30 = 140, max 100
    expect(calculateHighlightScore(games)).toBe(100)
  })

  it('Champions-League-Spiele bekommen hoeheren Score', () => {
    const clGame = makeGame({ leagueTier: 0 })
    const ligaGame = makeGame({ id: 2, leagueTier: 1 })
    // CL: 10+20=30, Liga: 10+10=20 -> Summe 50
    expect(calculateHighlightScore([clGame, ligaGame])).toBe(50)
  })

  it('ueberschreitet nie 100', () => {
    const games = Array.from({ length: 10 }, (_, i) =>
      makeGame({ id: i + 1, leagueTier: 0, isDerby: true }),
    )
    expect(calculateHighlightScore(games)).toBe(100)
  })
})

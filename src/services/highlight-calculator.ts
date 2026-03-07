import type { Game } from '../types/game.types'

// Berechne Highlight-Score fuer ein Wochenende basierend auf Anzahl und Qualitaet der Spiele
export function calculateHighlightScore(games: Game[]): number {
  let score = 0

  // Basis: Anzahl der Spiele
  score += games.length * 10

  // Liga-Qualitaet
  games.forEach(game => {
    if (game.leagueTier === 0) score += 20  // Champions League / Europa League
    if (game.leagueTier === 1) score += 10  // Top-Liga
    if (game.leagueTier === 2) score += 5   // 2. Liga
  })

  // Derby-Bonus
  const derbies = games.filter(g => g.isDerby).length
  score += derbies * 15

  // Dichte-Bonus: Viele Spiele in 48h
  if (games.length >= 4) score += 20
  if (games.length >= 6) score += 30

  // Maximaler Score: 100
  return Math.min(score, 100)
}

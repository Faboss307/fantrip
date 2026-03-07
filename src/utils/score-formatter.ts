// Formatiert den Highlight-Score als Prozent-String (z.B. "87%")
export function formatHighlightScore(score: number): string {
  return `${Math.round(score)}%`
}

// Gibt eine Farbe basierend auf dem Score zurueck (fuer Tailwind CSS)
export function getScoreColor(score: number): string {
  if (score >= 80) return 'text-green-400'
  if (score >= 60) return 'text-yellow-400'
  if (score >= 40) return 'text-orange-400'
  return 'text-red-400'
}

// Gibt ein Label fuer den Score zurueck
export function getScoreLabel(score: number): string {
  if (score >= 80) return 'Top-Wochenende'
  if (score >= 60) return 'Empfehlenswert'
  if (score >= 40) return 'Interessant'
  return 'Wenig Spiele'
}

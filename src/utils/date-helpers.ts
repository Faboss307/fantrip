// Formatiert ein Datum als deutsches Datum (z.B. "15. März 2024")
export function formatDateDE(date: Date): string {
  return date.toLocaleDateString('de-DE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}

// Formatiert eine Uhrzeit (z.B. "15:30 Uhr")
export function formatTimeDE(date: Date): string {
  return date.toLocaleTimeString('de-DE', {
    hour: '2-digit',
    minute: '2-digit',
  }) + ' Uhr'
}

// Gibt den Start des Wochenendes (Freitag) fuer ein gegebenes Datum zurueck
export function getWeekendStart(date: Date): Date {
  const d = new Date(date)
  const day = d.getDay()
  // 0=So, 1=Mo, ..., 5=Fr, 6=Sa
  // Wochenende = Fr-So: alle drei Tage auf denselben Freitag abbilden
  const diff = day === 0 ? -2 : day === 6 ? -1 : 5 - day
  d.setDate(d.getDate() + diff)
  d.setHours(0, 0, 0, 0)
  return d
}

// Prueft ob zwei Spiele am selben Wochenende (Fr-So) stattfinden
export function isSameWeekend(date1: Date, date2: Date): boolean {
  return getWeekendStart(date1).getTime() === getWeekendStart(date2).getTime()
}

// Formatiert ein Datum als ISO-String (YYYY-MM-DD)
export function toISODate(date: Date): string {
  return date.toISOString().split('T')[0] ?? ''
}

import { describe, it, expect } from 'vitest'
import { formatDateDE, formatTimeDE, isSameWeekend, toISODate } from '../../src/utils/date-helpers'

describe('date-helpers', () => {
  describe('toISODate', () => {
    it('formatiert Datum als YYYY-MM-DD', () => {
      expect(toISODate(new Date('2024-03-15T10:00:00Z'))).toBe('2024-03-15')
    })
  })

  describe('isSameWeekend', () => {
    it('erkennt Spiele am selben Wochenende', () => {
      const samstag = new Date('2024-03-16T15:00:00Z')
      const sonntag = new Date('2024-03-17T14:00:00Z')
      expect(isSameWeekend(samstag, sonntag)).toBe(true)
    })

    it('unterscheidet verschiedene Wochenenden', () => {
      const wochenende1 = new Date('2024-03-16T15:00:00Z')
      const wochenende2 = new Date('2024-03-23T15:00:00Z')
      expect(isSameWeekend(wochenende1, wochenende2)).toBe(false)
    })
  })

  describe('formatDateDE', () => {
    it('formatiert Datum auf Deutsch', () => {
      const date = new Date('2024-03-15T00:00:00')
      expect(formatDateDE(date)).toContain('2024')
    })
  })

  describe('formatTimeDE', () => {
    it('gibt Uhrzeit mit Uhr-Suffix zurueck', () => {
      const date = new Date('2024-03-15T15:30:00')
      expect(formatTimeDE(date)).toContain('Uhr')
    })
  })
})

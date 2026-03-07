import { describe, it, expect } from 'vitest'
import { calculateDistanceKm, areStadionsCombineable } from '../../src/utils/distance-calculator'

describe('distance-calculator', () => {
  describe('calculateDistanceKm', () => {
    it('berechnet Entfernung Berlin–Hamburg korrekt (~254km)', () => {
      const dist = calculateDistanceKm(52.52, 13.405, 53.55, 9.993)
      expect(dist).toBeGreaterThan(240)
      expect(dist).toBeLessThan(270)
    })

    it('gibt 0 fuer gleiche Koordinaten zurueck', () => {
      expect(calculateDistanceKm(51.5, -0.1, 51.5, -0.1)).toBe(0)
    })
  })

  describe('areStadionsCombineable', () => {
    it('gibt true fuer nahe Stadien (London Innenstadt)', () => {
      // Emirates und Stamford Bridge: ~10km
      expect(areStadionsCombineable(51.5549, -0.1084, 51.4816, -0.191)).toBe(true)
    })

    it('gibt false fuer weit entfernte Stadien', () => {
      // London und Manchester: ~260km
      expect(areStadionsCombineable(51.5, -0.1, 53.48, -2.2)).toBe(false)
    })
  })
})

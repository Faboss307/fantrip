import { describe, it, expect } from 'vitest'
import { formatHighlightScore, getScoreColor, getScoreLabel } from '../../src/utils/score-formatter'

describe('score-formatter', () => {
  describe('formatHighlightScore', () => {
    it('formatiert als Prozent-String', () => {
      expect(formatHighlightScore(87)).toBe('87%')
      expect(formatHighlightScore(100)).toBe('100%')
      expect(formatHighlightScore(0)).toBe('0%')
    })
  })

  describe('getScoreColor', () => {
    it('gibt green fuer hohe Scores', () => {
      expect(getScoreColor(80)).toContain('green')
      expect(getScoreColor(100)).toContain('green')
    })

    it('gibt yellow fuer mittlere Scores', () => {
      expect(getScoreColor(60)).toContain('yellow')
      expect(getScoreColor(79)).toContain('yellow')
    })

    it('gibt red fuer niedrige Scores', () => {
      expect(getScoreColor(0)).toContain('red')
      expect(getScoreColor(39)).toContain('red')
    })
  })

  describe('getScoreLabel', () => {
    it('gibt korrektes Label zurueck', () => {
      expect(getScoreLabel(80)).toBe('Top-Wochenende')
      expect(getScoreLabel(60)).toBe('Empfehlenswert')
      expect(getScoreLabel(40)).toBe('Interessant')
      expect(getScoreLabel(0)).toBe('Wenig Spiele')
    })
  })
})

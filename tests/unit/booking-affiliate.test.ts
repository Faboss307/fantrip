import { describe, it, expect } from 'vitest'
import { buildBookingAffiliateUrl } from '../../src/services/booking-affiliate'

// Umgebungsvariable fuer Tests simulieren
import.meta.env.VITE_BOOKING_AFFILIATE_ID = 'test-affiliate-123'

describe('buildBookingAffiliateUrl', () => {
  it('erzeugt eine gueltige Booking.com URL', () => {
    const url = buildBookingAffiliateUrl({
      city: 'London',
      checkIn: '2024-03-15',
      checkOut: '2024-03-17',
    })
    expect(url).toContain('booking.com')
    expect(url).toContain('London')
    expect(url).toContain('2024-03-15')
    expect(url).toContain('2024-03-17')
  })

  it('enthaelt die Affiliate-ID', () => {
    const url = buildBookingAffiliateUrl({
      city: 'Berlin',
      checkIn: '2024-04-01',
      checkOut: '2024-04-03',
    })
    expect(url).toContain('aid=')
  })
})

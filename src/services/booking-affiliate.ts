// Booking.com Affiliate-Links generieren
export function buildBookingAffiliateUrl(params: {
  city: string
  checkIn: string  // YYYY-MM-DD
  checkOut: string // YYYY-MM-DD
}): string {
  const affiliateId = import.meta.env.VITE_BOOKING_AFFILIATE_ID
  const baseUrl = 'https://www.booking.com/searchresults.html'

  const searchParams = new URLSearchParams({
    ss: params.city,
    checkin: params.checkIn,
    checkout: params.checkOut,
    aid: affiliateId ?? '',
  })

  return `${baseUrl}?${searchParams.toString()}`
}

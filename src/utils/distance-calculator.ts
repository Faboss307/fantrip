// Berechnet die Entfernung zwischen zwei Koordinaten in Kilometern (Haversine-Formel)
export function calculateDistanceKm(
  lat1: number,
  lng1: number,
  lat2: number,
  lng2: number,
): number {
  const R = 6371 // Erdradius in km
  const dLat = toRad(lat2 - lat1)
  const dLng = toRad(lng2 - lng1)
  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) *
    Math.sin(dLng / 2) * Math.sin(dLng / 2)
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a))
  return R * c
}

function toRad(degrees: number): number {
  return degrees * (Math.PI / 180)
}

// Prueft ob zwei Stadien logistisch kombinierbar sind (max. 50km Entfernung)
export function areStadionsCombineable(
  lat1: number, lng1: number,
  lat2: number, lng2: number,
  maxDistanceKm = 50,
): boolean {
  return calculateDistanceKm(lat1, lng1, lat2, lng2) <= maxDistanceKm
}

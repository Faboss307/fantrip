export interface UserProfile {
  id: string
  username?: string
  favoriteTeamId?: number
  favoriteTeamName?: string
  homeCity?: string
  maxFlightHours: number
  maxBudget: number
  preferredLeagues: number[]
  createdAt: Date
}

export interface FanLocation {
  id: string
  name: string
  type: 'pub' | 'meeting_point' | 'restaurant'
  lat: number
  lng: number
  address?: string
  city?: string
  stadiumId?: number
  description?: string
  isAwayFriendly: boolean
  addedBy?: string
  createdAt: Date
}

export interface TravelPlan {
  id: string
  userId: string
  title?: string
  city?: string
  startDate?: Date
  endDate?: Date
  status: 'planning' | 'booked' | 'completed'
  gameIds: number[]
  createdAt: Date
}

import { useAuthStore } from '../store/authStore'

// Liefert den gespeicherten Lieblingsverein des eingeloggten Nutzers
export function useFavoriteTeam() {
  const user = useAuthStore(state => state.user)

  return {
    favoriteTeamId: user?.favoriteTeamId ?? null,
    favoriteTeamName: user?.favoriteTeamName ?? null,
    hasFavoriteTeam: user?.favoriteTeamId !== undefined,
  }
}

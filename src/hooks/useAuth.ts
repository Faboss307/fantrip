import { useAuthStore } from '../store/authStore'

// Hook fuer Auth-Status
export function useAuth() {
  const user = useAuthStore(state => state.user)
  const isLoading = useAuthStore(state => state.isLoading)

  return {
    user,
    isLoading,
    isAuthenticated: user !== null,
  }
}

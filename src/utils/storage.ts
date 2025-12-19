import { SavedRequest } from '../types'

export const storage = {
  getSavedRequests(): SavedRequest[] {
    try {
      const stored = localStorage.getItem('apitest-saved-requests')
      return stored ? JSON.parse(stored) : []
    } catch {
      return []
    }
  },

  saveSavedRequests(requests: SavedRequest[]): void {
    try {
      localStorage.setItem('apitest-saved-requests', JSON.stringify(requests))
    } catch (error) {
      console.error('Failed to save requests:', error)
    }
  },

  clearSavedRequests(): void {
    localStorage.removeItem('apitest-saved-requests')
  }
}
export interface SavedRequest {
  id: string
  name: string
  method: string
  url: string
  headers: Record<string, string>
  body: string
  bodyType: 'none' | 'json' | 'form'
  createdAt: string
}

export interface ApiResponse {
  status: number
  statusText: string
  headers: Record<string, string>
  body: string
  error?: string
  isLoading: boolean
}
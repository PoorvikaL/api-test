import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { Button } from '../components/ui/button'
import { SavedRequest } from '../types'
import { Trash2, Clock, Zap, Globe } from 'lucide-react'

interface SavedRequestsPanelProps {
  savedRequests: SavedRequest[]
  setSavedRequests: (requests: SavedRequest[]) => void
}

export function SavedRequestsPanel({ savedRequests, setSavedRequests }: SavedRequestsPanelProps) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  const deleteRequest = (id: string) => {
    if (confirm('Are you sure you want to delete this saved request?')) {
      setSavedRequests(savedRequests.filter(req => req.id !== id))
    }
  }

  const loadRequest = (request: SavedRequest) => {
    setSelectedId(request.id)
    window.dispatchEvent(new CustomEvent('load-request', { detail: request }))
  }

  const getMethodGradient = (method: string) => {
    switch (method) {
      case 'GET': return 'from-green-400 to-emerald-600'
      case 'POST': return 'from-blue-400 to-indigo-600'
      case 'PUT': return 'from-yellow-400 to-orange-600'
      case 'DELETE': return 'from-red-400 to-pink-600'
      case 'PATCH': return 'from-purple-400 to-violet-600'
      default: return 'from-gray-400 to-gray-600'
    }
  }

  const getMethodIcon = (method: string) => {
    switch (method) {
      case 'GET': return <Globe className="w-3 h-3" />
      case 'POST': return <Zap className="w-3 h-3" />
      default: return <Clock className="w-3 h-3" />
    }
  }

  return (
    <div className="h-full flex flex-col">
      <Card className="flex-1 border-0 rounded-none bg-transparent">
        <CardHeader className="pb-4">
          <CardTitle className="text-lg font-bold text-white flex items-center gap-3">
            <div className="p-2 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg">
              <Clock className="w-5 h-5 text-white" />
            </div>
            Saved Requests
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 overflow-auto">
          {savedRequests.length === 0 ? (
            <div className="text-center py-12">
              <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-4">
                <Clock className="w-8 h-8 text-white/40" />
              </div>
              <p className="text-white/50 text-sm">No saved requests yet</p>
            </div>
          ) : (
            savedRequests.map((request) => (
              <div
                key={request.id}
                className={`p-3 rounded-xl border cursor-pointer transition-all duration-300 hover:scale-[1.02] hover:shadow-lg ${
                  selectedId === request.id 
                    ? 'bg-gradient-to-r from-purple-500/20 to-cyan-500/20 border-purple-500/30 shadow-lg shadow-purple-500/10' 
                    : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
                onClick={() => loadRequest(request)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <div className={`px-2 py-1 rounded-md bg-gradient-to-r ${getMethodGradient(request.method)} flex items-center gap-1`}>
                        {getMethodIcon(request.method)}
                        <span className="text-xs font-medium text-white">
                          {request.method}
                        </span>
                      </div>
                      <div className="text-sm font-medium text-white truncate">
                        {request.name}
                      </div>
                    </div>
                    <div className="text-xs text-white/50 truncate font-mono">
                      {request.url}
                    </div>
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={(e) => {
                      e.stopPropagation()
                      deleteRequest(request.id)
                    }}
                    className="h-7 w-7 text-white/40 hover:text-red-400 hover:bg-red-500/10 transition-all duration-300"
                  >
                    <Trash2 className="w-3 h-3" />
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  )
}
import { useEffect, useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { ApiResponse } from '../types'
import { CheckCircle, XCircle, AlertCircle, Download, Copy, Code, FileJson, FileText } from 'lucide-react'

export function ResponseDisplay() {
  const [response, setResponse] = useState<ApiResponse>({
    status: 0,
    statusText: '',
    headers: {},
    body: '',
    isLoading: false
  })
  const [activeTab, setActiveTab] = useState<'body' | 'headers' | 'raw'>('body')

  useEffect(() => {
    const handleResponse = (event: CustomEvent) => {
      setResponse(event.detail)
    }

    window.addEventListener('api-response', handleResponse as EventListener)
    return () => {
      window.removeEventListener('api-response', handleResponse as EventListener)
    }
  }, [])

  const getStatusConfig = (status: number) => {
    if (status >= 200 && status < 300) {
      return { 
        icon: CheckCircle, 
        color: 'text-green-400', 
        bg: 'from-green-500/20 to-emerald-500/20', 
        border: 'border-green-500/30',
        label: 'Success'
      }
    }
    if (status >= 300 && status < 400) {
      return { 
        icon: AlertCircle, 
        color: 'text-yellow-400', 
        bg: 'from-yellow-500/20 to-orange-500/20', 
        border: 'border-yellow-500/30',
        label: 'Redirect'
      }
    }
    if (status >= 400) {
      return { 
        icon: XCircle, 
        color: 'text-red-400', 
        bg: 'from-red-500/20 to-pink-500/20', 
        border: 'border-red-500/30',
        label: 'Error'
      }
    }
    return { 
      icon: Code, 
      color: 'text-gray-400', 
      bg: 'from-gray-500/20 to-slate-500/20', 
      border: 'border-gray-500/30',
      label: 'Unknown'
    }
  }

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text)
    // Show toast notification
    const toast = document.createElement('div')
    toast.className = 'fixed bottom-4 right-4 bg-green-500 text-white px-4 py-2 rounded-lg shadow-lg z-50 animate-pulse'
    toast.textContent = 'Copied to clipboard!'
    document.body.appendChild(toast)
    setTimeout(() => toast.remove(), 2000)
  }

  if (response.isLoading) {
    return (
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800/50 to-gray-900"></div>
        <CardContent className="relative p-12 text-center">
          <div className="relative inline-flex items-center justify-center w-20 h-20 mb-6">
            <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-xl opacity-50 animate-pulse"></div>
            <div className="relative w-16 h-16 bg-gray-900 rounded-full flex items-center justify-center">
              <div className="w-8 h-8 border-3 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
            </div>
          </div>
          <h3 className="text-xl font-semibold text-white mb-2">Executing Request</h3>
          <p className="text-gray-400">Waiting for server response...</p>
          <div className="mt-6 flex justify-center gap-2">
            <div className="w-2 h-2 bg-blue-400 rounded-full animate-bounce"></div>
            <div className="w-2 h-2 bg-purple-400 rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
            <div className="w-2 h-2 bg-pink-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
          </div>
        </CardContent>
      </Card>
    )
  }

  if (response.status === 0 && !response.error) {
    return (
      <Card className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800/50 to-gray-900"></div>
        <CardHeader className="relative">
          <CardTitle className="text-xl font-bold text-white flex items-center gap-3">
            <div className="relative group">
              <div className="absolute -inset-1 bg-gradient-to-r from-gray-600 to-gray-700 rounded-lg blur opacity-50 group-hover:opacity-75 transition duration-300"></div>
              <div className="relative p-2 bg-gray-900 rounded-lg">
                <Download className="w-5 h-5 text-white" />
              </div>
            </div>
            Response
          </CardTitle>
        </CardHeader>
        <CardContent className="relative">
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gray-800/50 rounded-full flex items-center justify-center mx-auto mb-6 border border-gray-700">
              <Download className="w-12 h-12 text-gray-600" />
            </div>
            <h3 className="text-lg font-medium text-gray-300 mb-2">No Response Yet</h3>
            <p className="text-gray-500 text-sm">Send a request to see the response data here</p>
          </div>
        </CardContent>
      </Card>
    )
  }

  const statusConfig = getStatusConfig(response.status)
  const StatusIcon = statusConfig.icon

  return (
    <Card className="relative overflow-hidden">
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800/50 to-gray-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(239,68,68,0.1),transparent_50%)]"></div>
      
      <CardHeader className="relative pb-4">
        <CardTitle className="text-xl font-bold text-white flex items-center gap-3">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative p-2 bg-gray-900 rounded-lg">
              <Download className="w-5 h-5 text-white" />
            </div>
          </div>
          Response
          <div className="ml-auto flex items-center gap-3">
            <div className={`flex items-center gap-2 px-3 py-1.5 rounded-lg bg-gradient-to-r ${statusConfig.bg} border ${statusConfig.border}`}>
              <StatusIcon className={`w-4 h-4 ${statusConfig.color}`} />
              <span className="text-sm font-medium text-white">{statusConfig.label}</span>
            </div>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="relative space-y-6">
        {/* Status Bar */}
        <div className="flex items-center gap-4 p-4 bg-gray-800/30 rounded-xl border border-gray-700">
          <div className={`flex items-center gap-3 px-4 py-2 rounded-lg bg-gradient-to-r ${statusConfig.bg} border ${statusConfig.border}`}>
            <StatusIcon className={`w-5 h-5 ${statusConfig.color}`} />
            <span className="text-lg font-bold text-white">{response.status}</span>
            <span className="text-sm text-gray-300">{response.statusText}</span>
          </div>
          <div className="flex-1 text-sm text-gray-400">
            {response.headers['content-type'] && (
              <span>Type: {response.headers['content-type'].split(';')[0]}</span>
            )}
          </div>
          <div className="text-sm text-gray-400">
            {response.headers['content-length'] && (
              <span>Size: {(parseInt(response.headers['content-length']) / 1024).toFixed(2)} KB</span>
            )}
          </div>
        </div>

        {/* Error Display */}
        {response.error && (
          <div className="p-4 bg-red-500/10 border border-red-500/30 rounded-xl">
            <div className="flex items-center gap-2 text-red-400 font-medium mb-2">
              <XCircle className="w-5 h-5" />
              Network Error
            </div>
            <div className="text-red-300 text-sm font-mono">{response.error}</div>
          </div>
        )}

        {/* Tabs */}
        <div className="flex gap-1 p-1 bg-gray-800/30 rounded-lg border border-gray-700">
          {[
            { id: 'body', label: 'Body', icon: FileJson, count: response.body ? '1' : null },
            { id: 'headers', label: 'Headers', icon: Code, count: Object.keys(response.headers).length },
            { id: 'raw', label: 'Raw', icon: FileText, count: null }
          ].map(tab => {
            const Icon = tab.icon
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-md text-sm font-medium transition-all duration-200 ${
                  activeTab === tab.id
                    ? 'bg-gray-900 text-white border border-gray-600'
                    : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                }`}
              >
                <Icon className="w-4 h-4" />
                {tab.label}
                {tab.count && (
                  <span className="text-xs bg-gray-700 px-1.5 py-0.5 rounded">{tab.count}</span>
                )}
              </button>
            )
          })}
        </div>

        {/* Tab Content */}
        <div className="min-h-[200px]">
          {activeTab === 'body' && response.body && (
            <div className="relative">
              <div className="absolute top-2 right-2 z-10">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(response.body)}
                  className="bg-gray-800/50 hover:bg-gray-800 text-gray-400 hover:text-white"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700 overflow-auto max-h-96">
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono">
                  {response.body}
                </pre>
              </div>
            </div>
          )}

          {activeTab === 'headers' && Object.keys(response.headers).length > 0 && (
            <div className="relative">
              <div className="absolute top-2 right-2 z-10">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(JSON.stringify(response.headers, null, 2))}
                  className="bg-gray-800/50 hover:bg-gray-800 text-gray-400 hover:text-white"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700 overflow-auto max-h-96">
                <div className="space-y-2">
                  {Object.entries(response.headers).map(([key, value]) => (
                    <div key={key} className="flex gap-3 text-sm font-mono">
                      <span className="text-blue-400 min-w-32">{key}:</span>
                      <span className="text-gray-300 flex-1 break-all">{value}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'raw' && (
            <div className="relative">
              <div className="absolute top-2 right-2 z-10">
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => copyToClipboard(JSON.stringify({
                    status: response.status,
                    statusText: response.statusText,
                    headers: response.headers,
                    body: response.body
                  }, null, 2))}
                  className="bg-gray-800/50 hover:bg-gray-800 text-gray-400 hover:text-white"
                >
                  <Copy className="w-4 h-4" />
                </Button>
              </div>
              <div className="bg-gray-900/50 rounded-xl p-4 border border-gray-700 overflow-auto max-h-96">
                <pre className="text-sm text-gray-300 whitespace-pre-wrap font-mono">
                  {JSON.stringify({
                    status: response.status,
                    statusText: response.statusText,
                    headers: response.headers,
                    body: response.body
                  }, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  )
}
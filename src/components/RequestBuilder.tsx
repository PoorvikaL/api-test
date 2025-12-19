import { useState, useEffect } from 'react'
import { Button } from '../components/ui/button'
import { Input } from '../components/ui/input'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { Label } from '../components/ui/label'
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card'
import { HeaderInput } from './HeaderInput'
import { BodyEditor } from './BodyEditor'
import { validateUrl } from '../utils/validateUrl'
import { formatJson } from '../utils/formatJson'
import { SavedRequest } from '../types'
import { Play, Save, Plus, Zap, Globe, Shield, ArrowRight, Sparkles } from 'lucide-react'

export function RequestBuilder({ 
  savedRequests, 
  setSavedRequests 
}: { 
  savedRequests: SavedRequest[]
  setSavedRequests: (requests: SavedRequest[]) => void 
}) {
  const [method, setMethod] = useState('GET')
  const [url, setUrl] = useState('')
  const [headers, setHeaders] = useState([{ key: '', value: '' }])
  const [body, setBody] = useState('')
  const [bodyType, setBodyType] = useState<'none' | 'json' | 'form'>('none')
  const [isLoading, setIsLoading] = useState(false)
  const [isFocused, setIsFocused] = useState(false)

  useEffect(() => {
    const handleLoadRequest = (event: CustomEvent) => {
      const request = event.detail as SavedRequest
      setMethod(request.method)
      setUrl(request.url)
      setHeaders(Object.entries(request.headers).map(([key, value]) => ({ key, value })))
      setBody(request.body)
      setBodyType(request.bodyType)
    }

    const handleSave = () => saveRequest()
    const handleSend = () => sendRequest()

    window.addEventListener('load-request-data', handleLoadRequest as EventListener)
    window.addEventListener('save-request', handleSave)
    window.addEventListener('send-request', handleSend)
    
    return () => {
      window.removeEventListener('load-request-data', handleLoadRequest as EventListener)
      window.removeEventListener('save-request', handleSave)
      window.removeEventListener('send-request', handleSend)
    }
  }, [url, method, headers, body, bodyType, savedRequests])

  const addHeader = () => {
    setHeaders([...headers, { key: '', value: '' }])
  }

  const removeHeader = (index: number) => {
    setHeaders(headers.filter((_, i) => i !== index))
  }

  const updateHeader = (index: number, field: 'key' | 'value', value: string) => {
    const newHeaders = [...headers]
    newHeaders[index][field] = value
    setHeaders(newHeaders)
  }

  const sendRequest = async () => {
    if (!validateUrl(url)) {
      alert('Please enter a valid URL')
      return
    }

    setIsLoading(true)
    
    try {
      const requestHeaders: Record<string, string> = {}
      headers.forEach(h => {
        if (h.key && h.value) {
          requestHeaders[h.key] = h.value
        }
      })

      const options: RequestInit = {
        method,
        headers: requestHeaders,
      }

      if (bodyType !== 'none' && body) {
        if (bodyType === 'json') {
          options.body = body
          requestHeaders['Content-Type'] = 'application/json'
        } else {
          options.body = body
          requestHeaders['Content-Type'] = 'application/x-www-form-urlencoded'
        }
      }

      const response = await fetch(url, options)
      const responseHeaders: Record<string, string> = {}
      response.headers.forEach((value, key) => {
        responseHeaders[key] = value
      })

      const responseBody = await response.text()

      window.dispatchEvent(new CustomEvent('api-response', {
        detail: {
          status: response.status,
          statusText: response.statusText,
          headers: responseHeaders,
          body: responseBody,
          isLoading: false
        }
      }))

    } catch (error) {
      window.dispatchEvent(new CustomEvent('api-response', {
        detail: {
          status: 0,
          statusText: 'Network Error',
          headers: {},
          body: '',
          error: error instanceof Error ? error.message : 'Unknown error',
          isLoading: false
        }
      }))
    } finally {
      setIsLoading(false)
    }
  }

  const saveRequest = () => {
    const name = prompt('Enter a name for this request:')
    if (!name) return

    const newRequest: SavedRequest = {
      id: Date.now().toString(),
      name,
      method,
      url,
      headers: headers.reduce((acc, h) => {
        if (h.key && h.value) {
          acc[h.key] = h.value
        }
        return acc
      }, {} as Record<string, string>),
      body,
      bodyType,
      createdAt: new Date().toISOString()
    }

    if (savedRequests.length >= 20) {
      alert('Maximum 20 saved requests reached. Please delete some first.')
      return
    }

    setSavedRequests([...savedRequests, newRequest])
  }

  const getMethodConfig = (method: string) => {
    const configs = {
      GET: { gradient: 'from-emerald-500 to-teal-600', icon: Globe, bg: 'bg-emerald-500/10' },
      POST: { gradient: 'from-blue-500 to-indigo-600', icon: Zap, bg: 'bg-blue-500/10' },
      PUT: { gradient: 'from-amber-500 to-orange-600', icon: ArrowRight, bg: 'bg-amber-500/10' },
      DELETE: { gradient: 'from-red-500 to-rose-600', icon: Sparkles, bg: 'bg-red-500/10' },
      PATCH: { gradient: 'from-purple-500 to-violet-600', icon: Shield, bg: 'bg-purple-500/10' },
      HEAD: { gradient: 'from-gray-500 to-slate-600', icon: Globe, bg: 'bg-gray-500/10' },
      OPTIONS: { gradient: 'from-cyan-500 to-blue-600', icon: Globe, bg: 'bg-cyan-500/10' }
    }
    return configs[method as keyof typeof configs] || configs.GET
  }

  const methodConfig = getMethodConfig(method)
  const MethodIcon = methodConfig.icon

  return (
    <Card className={`relative overflow-hidden transition-all duration-500 ${
      isFocused ? 'ring-2 ring-blue-500/50 ring-offset-2 ring-offset-black' : ''
    }`}>
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-br from-gray-900 via-gray-800/50 to-gray-900"></div>
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(59,130,246,0.1),transparent_50%)]"></div>
      
      <CardHeader className="relative pb-4">
        <CardTitle className="text-xl font-bold text-white flex items-center gap-3">
          <div className="relative group">
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 to-purple-500 rounded-lg blur opacity-75 group-hover:opacity-100 transition duration-300"></div>
            <div className="relative p-2 bg-gray-900 rounded-lg">
              <Globe className="w-5 h-5 text-white" />
            </div>
          </div>
          Request Builder
          <div className="ml-auto flex items-center gap-2">
            <kbd className="text-xs bg-gray-800 px-2 py-1 rounded text-gray-400">⌘S</kbd>
            <span className="text-xs text-gray-500">to save</span>
          </div>
        </CardTitle>
      </CardHeader>
      
      <CardContent className="relative space-y-6">
        {/* Method and URL */}
        <div className="flex gap-3">
          <div className="w-40">
            <Label htmlFor="method" className="text-sm font-medium text-gray-300 mb-2 block">Method</Label>
            <Select value={method} onValueChange={setMethod}>
              <SelectTrigger className="bg-gray-800/50 border-gray-700 text-white hover:bg-gray-800 transition-all duration-300">
                <div className="flex items-center gap-2">
                  <div className={`w-2 h-2 rounded-full bg-gradient-to-r ${methodConfig.gradient}`}></div>
                  <SelectValue />
                </div>
              </SelectTrigger>
              <SelectContent className="bg-gray-900 border-gray-700">
                {['GET', 'POST', 'PUT', 'DELETE', 'PATCH', 'HEAD', 'OPTIONS'].map(m => {
                  const config = getMethodConfig(m)
                  const Icon = config.icon
                  return (
                    <SelectItem key={m} value={m} className="text-white hover:bg-gray-800">
                      <div className="flex items-center gap-2">
                        <Icon className="w-4 h-4" />
                        {m}
                      </div>
                    </SelectItem>
                  )
                })}
              </SelectContent>
            </Select>
          </div>
          <div className="flex-1">
            <Label htmlFor="url" className="text-sm font-medium text-gray-300 mb-2 block">Endpoint URL</Label>
            <div className="relative">
              <Input
                id="url"
                type="text"
                placeholder="https://api.example.com/v1/endpoint"
                value={url}
                onChange={(e) => setUrl(e.target.value)}
                onFocus={() => setIsFocused(true)}
                onBlur={() => setIsFocused(false)}
                className="bg-gray-800/50 border-gray-700 text-white placeholder-gray-500 hover:bg-gray-800 focus:bg-gray-800 transition-all duration-300 pr-10"
              />
              {url && validateUrl(url) && (
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Headers */}
        <div>
          <div className="flex items-center justify-between mb-3">
            <Label className="text-sm font-medium text-gray-300 flex items-center gap-2">
              <Shield className="w-4 h-4 text-blue-400" />
              Headers
              <span className="text-xs text-gray-500">({headers.filter(h => h.key && h.value).length} active)</span>
            </Label>
            <Button
              variant="outline"
              size="sm"
              onClick={addHeader}
              className="bg-gray-800/50 border-gray-700 text-white hover:bg-gray-800 transition-all duration-300"
            >
              <Plus className="w-4 h-4 mr-1" />
              Add Header
            </Button>
          </div>
          <div className="space-y-2">
            {headers.map((header, index) => (
              <HeaderInput
                key={index}
                header={header}
                onChange={(field, value) => updateHeader(index, field, value)}
                onRemove={() => removeHeader(index)}
              />
            ))}
          </div>
        </div>

        {/* Body */}
        <BodyEditor
          bodyType={bodyType}
          body={body}
          onBodyTypeChange={setBodyType}
          onBodyChange={setBody}
        />

        {/* Action Buttons */}
        <div className="flex gap-3 pt-4">
          <Button
            onClick={sendRequest}
            disabled={!url || isLoading}
            className={`relative group bg-gradient-to-r ${methodConfig.gradient} hover:shadow-2xl hover:shadow-blue-500/25 text-white font-medium transition-all duration-300 transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none`}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-white/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity rounded-lg"></div>
            <div className="relative flex items-center">
              {isLoading ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin mr-2"></div>
                  Sending...
                </>
              ) : (
                <>
                  <MethodIcon className="w-4 h-4 mr-2" />
                  Send Request
                  <kbd className="ml-2 text-xs bg-white/20 px-2 py-0.5 rounded">⌘Enter</kbd>
                </>
              )}
            </div>
          </Button>
          <Button
            variant="outline"
            onClick={saveRequest}
            className="bg-gray-800/50 border-gray-700 text-white hover:bg-gray-800 transition-all duration-300"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Request
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
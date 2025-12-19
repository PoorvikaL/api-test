import { Input } from '../components/ui/input'
import { Button } from '../components/ui/button'
import { X } from 'lucide-react'

interface HeaderInputProps {
  header: { key: string; value: string }
  onChange: (field: 'key' | 'value', value: string) => void
  onRemove: () => void
}

export function HeaderInput({ header, onChange, onRemove }: HeaderInputProps) {
  return (
    <div className="group relative">
      <div className="flex gap-2 p-2 bg-gray-800/30 rounded-lg border border-gray-700 hover:border-gray-600 transition-all duration-300">
        <Input
          placeholder="Header name"
          value={header.key}
          onChange={(e) => onChange('key', e.target.value)}
          className="bg-transparent border-none text-white placeholder-gray-500 hover:bg-transparent focus:bg-transparent focus:ring-0 focus:ring-offset-0 px-0"
        />
        <div className="text-gray-600">:</div>
        <Input
          placeholder="Header value"
          value={header.value}
          onChange={(e) => onChange('value', e.target.value)}
          className="flex-1 bg-transparent border-none text-white placeholder-gray-500 hover:bg-transparent focus:bg-transparent focus:ring-0 focus:ring-offset-0 px-0"
        />
        <Button
          variant="ghost"
          size="icon"
          onClick={onRemove}
          className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 text-gray-500 hover:text-red-400 hover:bg-red-500/10 h-8 w-8"
        >
          <X className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
import { Textarea } from '../components/ui/textarea'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select'
import { Label } from '../components/ui/label'
import { Code } from 'lucide-react'

interface BodyEditorProps {
  bodyType: 'none' | 'json' | 'form'
  body: string
  onBodyTypeChange: (type: 'none' | 'json' | 'form') => void
  onBodyChange: (body: string) => void
}

export function BodyEditor({ bodyType, body, onBodyTypeChange, onBodyChange }: BodyEditorProps) {
  return (
    <div>
      <Label className="text-sm font-medium text-white/80 flex items-center gap-2 mb-3">
        <Code className="w-4 h-4" />
        Request Body
      </Label>
      <div className="space-y-3">
        <Select value={bodyType} onValueChange={onBodyTypeChange}>
          <SelectTrigger className="w-48 bg-white/5 border-white/10 text-white hover:bg-white/10 transition-all duration-300">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-black/90 border border-white/10">
            <SelectItem value="none" className="text-white hover:bg-white/10">None</SelectItem>
            <SelectItem value="json" className="text-white hover:bg-white/10">JSON</SelectItem>
            <SelectItem value="form" className="text-white hover:bg-white/10">Form Data</SelectItem>
          </SelectContent>
        </Select>

        {bodyType !== 'none' && (
          <Textarea
            placeholder={bodyType === 'json' ? '{\n  "key": "value"\n}' : 'key1=value1&key2=value2'}
            value={body}
            onChange={(e) => onBodyChange(e.target.value)}
            className="min-h-32 bg-white/5 border-white/10 text-white placeholder-white/40 font-mono text-sm hover:bg-white/10 focus:bg-white/10 transition-all duration-300"
          />
        )}
      </div>
    </div>
  )
}
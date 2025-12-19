export function formatJson(jsonString: string): { formatted: string; isValid: boolean } {
  try {
    const parsed = JSON.parse(jsonString)
    return {
      formatted: JSON.stringify(parsed, null, 2),
      isValid: true
    }
  } catch {
    return {
      formatted: jsonString,
      isValid: false
    }
  }
}
export function inspectCounter(command, seconds) {
  const changed = seconds >= 3
  const persistent = changed && command === 'SET'
  if (!persistent && seconds >= 10) return { value: null, ttl: -2 }
  return { value: changed ? '2' : '1', ttl: persistent ? -1 : 10 - seconds }
}

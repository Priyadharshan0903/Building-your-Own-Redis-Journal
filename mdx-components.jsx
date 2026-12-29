import Snippet, { Example } from './components/Snippet'

export function useMDXComponents(components) {
  return { pre: Snippet, Example, ...components }
}

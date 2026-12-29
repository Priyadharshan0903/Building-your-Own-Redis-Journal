import Snippet from './components/Snippet'

export function useMDXComponents(components) {
  return { pre: Snippet, ...components }
}

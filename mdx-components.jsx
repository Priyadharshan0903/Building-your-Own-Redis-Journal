import Link from 'next/link'
import Snippet, { Example } from './components/Snippet'

export function useMDXComponents(components) {
  return { a: Link, pre: Snippet, Example, ...components }
}

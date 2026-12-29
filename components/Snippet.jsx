import { Children, Fragment, isValidElement } from 'react'
import { createHighlighterCoreSync } from 'shiki/core'
import { createJavaScriptRegexEngine } from 'shiki/engine/javascript'
import rust from 'shiki/langs/rust.mjs'
import shell from 'shiki/langs/shellscript.mjs'
import darkPlus from 'shiki/themes/dark-plus.mjs'
import Editor from './Editor'

// Tokenize while Next renders the MDX. The grammar and theme stay on the server.
const highlighter = createHighlighterCoreSync({
  langs: [rust, shell],
  themes: [darkPlus],
  engine: createJavaScriptRegexEngine(),
})

function panel(code) {
  const lang = code.props.className?.replace('language-', '') || 'text'
  const source = code.props.children.replace(/\n$/, '')
  const names = { rust: 'main.rs', bash: 'Terminal', redis: 'redis-cli', text: 'Output' }
  const syntax = lang === 'rust' || lang === 'bash' ? lang : 'text'
  const lines = highlighter.codeToTokensBase(source, { lang: syntax, theme: 'dark-plus' })
  return {
    name: names[lang] || lang,
    lang,
    content: (
      <pre className={'language-' + lang}><code>
        {lines.map((line, i) => (
          <Fragment key={i}>
            {i > 0 && '\n'}
            <span className="editor-line" data-line={i + 1}>
              {line.map((token, j) => (
                <span style={{ color: token.color }} key={j}>{token.content}</span>
              ))}
            </span>
          </Fragment>
        ))}
      </code></pre>
    ),
  }
}

export default function Snippet({ children }) {
  return <Editor panels={[panel(children)]} />
}

// A pair of ordinary fenced blocks becomes one Rust example with an Output tab.
export function Example({ children }) {
  const blocks = Children.toArray(children).filter(isValidElement)
  return <Editor panels={blocks.map(block => panel(block.props.children))} />
}

'use client'

import { useRef } from 'react'
import { ChevronDown } from 'lucide-react'
import styles from './Conversation.module.css'

export function Conversation({ children }) {
  const root = useRef(null)

  function disclose(open) {
    for (const exchange of root.current.querySelectorAll('details')) {
      exchange.open = open
    }
  }

  return (
    <section ref={root} className={styles.conversation} aria-label="Conversation">
      <div className={styles.actions}>
        <button onClick={() => disclose(true)}>Expand all</button>
        <button onClick={() => disclose(false)}>Collapse all</button>
      </div>
      {children}
    </section>
  )
}

export function Exchange({ title, children }) {
  return (
    <details className={styles.exchange}>
      <summary>
        {title}
        <ChevronDown aria-hidden="true" />
      </summary>
      <div className={styles.dialogue}>{children}</div>
    </details>
  )
}

export function Mine({ children }) {
  return (
    <>
      <div className={styles.mine}>
        <strong>Priyadharshan</strong>
        {children}
      </div>
      <strong className={styles.speaker}>Tutor</strong>
    </>
  )
}

export function Note({ children }) {
  return (
    <aside className={styles.note}>
      <strong>Editor’s note</strong>
      {children}
    </aside>
  )
}

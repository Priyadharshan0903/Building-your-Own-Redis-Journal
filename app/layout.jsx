import '@fontsource/patrick-hand/latin-400.css'
import './journal.css'
import Reader from '../components/Reader'

export const metadata = {
  title: { default: 'Redis Journal', template: '%s · Redis Journal' },
  description: 'An illustrated introduction to Redis, TCP connections and Rust.',
}

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>
        <Reader>{children}</Reader>
      </body>
    </html>
  )
}

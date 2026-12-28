import '@fontsource-variable/inter'
import './journal.css'
import Reader from '../components/Reader'

export const metadata = {
  title: { default: 'Redis Journal', template: '%s · Redis Journal' },
  description:
    'Priyadharshan’s engineering journal about learning Redis and building a server in Rust.',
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

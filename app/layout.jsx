import '@fontsource-variable/newsreader'
import '@fontsource-variable/inter'
import '@fontsource/patrick-hand/latin-400.css'
import './journal.css'
import Reader from '../components/Reader'

export const metadata = {
  title: { default: 'Redis Journal', template: '%s · Redis Journal' },
  description: 'Priyadharshan’s engineering journal about building Redis in Rust, one small experiment at a time.',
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

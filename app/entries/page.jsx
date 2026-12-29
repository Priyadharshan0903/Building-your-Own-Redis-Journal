import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import JournalArt from '../../components/JournalArt'
import { entries, displayDate } from '../../content/index.mjs'

export const metadata = {
  title: 'All entries',
  description: 'Engineering case studies on Redis and Rust, from the first command to a working server.',
}

export default function Archive() {
  const newest = [...entries].sort((a, b) => b.date.localeCompare(a.date))
  return (
    <main className="archive" id="lesson">
      <p className="hand">Priyadharshan’s engineering journal</p>
      <h1>Building Redis in Rust</h1>
      <p className="deck">
        Small experiments with real commands, short Rust programs, and the
        things that happen between a request and a reply.
      </p>
      <div className="archive-intro">
        <h2>All entries</h2>
        <Link href="/">Start with the first entry <ArrowUpRight /></Link>
      </div>
      {newest.map(p => (
        <Link className="entry-row" key={p.slug} href={p.href}>
          <div>
            <span className="meta"><time dateTime={p.date}>{displayDate(p.date)}</time> · {p.subject}</span>
            <h3>{p.title}</h3>
            <p>{p.description}</p>
          </div>
          <JournalArt slug={p.slug} />
        </Link>
      ))}
      <Link className="plan-link" href="/roadmap/">Browse the study plan <ArrowUpRight /></Link>
    </main>
  )
}

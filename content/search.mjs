// Keep prose and code searchable, without indexing component names or link URLs.
function plainText(mdx) {
  return mdx
    .replace(/^import .*$/gm, '')
    .replace(/^<[^>]+>$/gm, '')
    .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
    .replace(/^\x60\x60\x60\w*$/gm, '')
    .replace(/\x60|\*\*/g, '')
    .replace(/\s+/g, ' ').trim()
}

export function indexEntry(page, mdx) {
  const [intro, ...parts] = mdx.split(/<h2 id="([^"]+)">([^<]+)<\/h2>/g)
  const sections = []
  for (let i = 0; i < parts.length; i += 3) {
    sections.push({ id: parts[i], text: parts[i + 1], body: plainText(parts[i + 2]) })
  }
  return {
    title: page.title, href: page.href, tab: page.tab,
    body: [page.description, page.subject, ...page.sources.map(([label]) => label), plainText(intro)].join(' · '),
    sections,
  }
}

// Match the start of words, snake_case segments and Rust type names such as TcpStream.
export function matchStart(text, needle) {
  if (!needle) return 0
  const value = text.toLowerCase()
  for (let at = value.indexOf(needle); at >= 0; at = value.indexOf(needle, at + 1)) {
    if (!at || !/[a-z0-9]/.test(needle[0]) || !/[a-z0-9]/.test(value[at - 1])) return at
    if (/[a-z]/.test(text[at - 1]) && /[A-Z]/.test(text[at])) return at
  }
  return -1
}

function excerpt(body, at) {
  const start = at > 35 ? body.lastIndexOf(' ', at - 22) + 1 : 0
  const end = start + 105
  return (start ? '…' : '') + body.slice(start, end).trim() + (end < body.length ? '…' : '')
}

export function searchJournal(index, current, query) {
  const needle = query.trim().toLowerCase()
  const hits = []
  function add(group, href, title, body, chapter) {
    const inTitle = matchStart(title, needle) !== -1
    const at = matchStart(body, needle)
    const inLabel = group === 'Journal' && matchStart(chapter, needle) !== -1
    if (!inTitle && !inLabel && at === -1) return
    hits.push({
      group: needle ? 'Search results' : group,
      href, title, chapter, section: group !== 'Journal',
      excerpt: !inTitle && !inLabel && at >= 0 ? excerpt(body, at) : '',
      rank: inTitle ? 0 : inLabel ? 1 : 2,
    })
  }
  for (const page of index) {
    const here = page.href === current
    if (here || needle) {
      for (const section of page.sections) {
        const href = (here ? '' : page.href) + '#' + section.id
        add(here ? 'In this entry' : 'Other sections', href, section.text, section.body, here ? '' : page.tab)
      }
    }
    add('Journal', page.href, page.title, page.body, page.tab)
  }
  return hits.sort((a, b) => a.rank - b.rank
    || Number(b.href.startsWith('#')) - Number(a.href.startsWith('#'))
    || Number(a.section) - Number(b.section))
}

// Reading order. Dates reflect when each experiment was first documented.
export const pages = [
  {
    slug: 'starting-out',
    href: '/',
    tab: 'Clients and keys',
    date: '2026-12-28',
    subject: 'Redis internals',
    title: 'The key that outlived its client',
    description: 'Two terminals and a single SET command reveal where Redis keeps a value after its writer disconnects.',
    sources: [
      ['SET', 'https://redis.io/docs/latest/commands/set/'],
      ['GET', 'https://redis.io/docs/latest/commands/get/'],
      ['Redis persistence', 'https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/'],
    ],
  },
  {
    slug: 'tcp-and-rust',
    href: '/tcp-and-rust/',
    tab: 'TCP connections',
    date: '2026-12-29',
    subject: 'Networking',
    title: 'Who answers PING?',
    description: 'A ten-second pause between connecting and sending PING reveals the difference between accepting a connection and reading a command.',
    sources: [
      ['TcpListener', 'https://doc.rust-lang.org/std/net/struct.TcpListener.html'],
      ['TcpStream', 'https://doc.rust-lang.org/std/net/struct.TcpStream.html'],
      ['Redis protocol', 'https://redis.io/docs/latest/develop/reference/protocol-spec/'],
    ],
  },
  {
    slug: 'request-loop',
    href: '/request-loop/',
    tab: 'The request loop',
    date: '2026-12-29',
    subject: 'Rust',
    title: 'The loop that never waited',
    description: 'A Rust program printed “Waiting for request” three times and finished immediately. Moving one line into the loop changed how it behaved.',
    sources: [
      ['Rust loops', 'https://doc.rust-lang.org/book/ch03-05-control-flow.html#repetition-with-loops'],
      ['Reading a line', 'https://doc.rust-lang.org/std/io/struct.Stdin.html#method.read_line'],
      ['Ownership', 'https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html'],
    ],
  },
  {
    slug: 'string-slices',
    href: '/string-slices/',
    tab: 'String slices',
    date: '2026-12-29',
    subject: 'Rust',
    title: 'Where did the newline go?',
    description: 'One print statement produced two lines of output. A look at the memory addresses explains how Rust trims a string without copying it.',
    sources: [
      ['String slices', 'https://doc.rust-lang.org/book/ch04-03-slices.html'],
      ['Rust trim()', 'https://doc.rust-lang.org/std/primitive.str.html#method.trim'],
      ['Borrowing', 'https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html'],
    ],
  },
  {
    slug: 'expiration',
    href: '/expiration/',
    tab: 'Key expiry',
    date: '2026-12-28',
    subject: 'Redis internals',
    title: 'Same value, different deadlines',
    description: 'Two ways to update a Redis counter produce the same value. Only one keeps the original expiry time.',
    sources: [
      ['EXPIRE', 'https://redis.io/docs/latest/commands/expire/'],
      ['TTL', 'https://redis.io/docs/latest/commands/ttl/'],
      ['Redis 7.2.4 · setKey', 'https://github.com/redis/redis/blob/7.2.4/src/db.c#L295-L315'],
    ],
  },
  {
    slug: 'roadmap',
    href: '/roadmap/',
    tab: 'Study plan',
    date: '2026-12-28',
    subject: 'Study plan',
    title: 'From a first read to a working server',
    description: 'Use a real Redis instance as a reference. At each stage, make a prediction and find a way to test it.',
    sources: [
      ['Redis internals', 'https://redis.io/docs/latest/operate/oss_and_stack/reference/internals/'],
      ['The Rust Book', 'https://doc.rust-lang.org/book/'],
      ['Tokio Mini-Redis', 'https://github.com/tokio-rs/mini-redis'],
    ],
  },
]

export const entries = pages.filter((page) => page.slug !== 'roadmap')

export function displayDate(date) {
  return new Date(date).toLocaleDateString('en-GB', {
    day: 'numeric', month: 'short', year: 'numeric', timeZone: 'UTC',
  })
}

// Paths are permanent. Keep future plans on the roadmap until there's an entry to read.
export const pages = [
  {
    slug: 'starting-out',
    href: '/',
    kind: 'Journal',
    title: 'Building my own Redis in Rust',
    date: '2026-12-28',
    description:
      'Why I’m learning Redis before writing a database in Rust, starting with one SET command.',
    sources: [
      ['SET command', 'https://redis.io/docs/latest/commands/set/'],
      [
        'Redis wire protocol',
        'https://redis.io/docs/latest/develop/reference/protocol-spec/',
      ],
      [
        'Redis persistence',
        'https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/',
      ],
    ],
  },
  {
    slug: 'tcp-and-rust',
    href: '/tcp-and-rust/',
    kind: 'Journal',
    title: 'Who answers PING?',
    date: '2026-12-29',
    description:
      'Learning TCP and Rust through a conversation about accept(), a PING/PONG loop, ownership and string slices with trim().',
    sources: [
      ['Rust · TcpListener', 'https://doc.rust-lang.org/std/net/struct.TcpListener.html'],
      ['Rust · TcpStream', 'https://doc.rust-lang.org/std/net/struct.TcpStream.html'],
      ['Rust · String slices', 'https://doc.rust-lang.org/book/ch04-03-slices.html'],
      ['Rust · trim()', 'https://doc.rust-lang.org/std/primitive.str.html#method.trim'],
      ['Redis protocol', 'https://redis.io/docs/latest/develop/reference/protocol-spec/'],
    ],
  },
  {
    slug: 'expiration',
    href: '/expiration/',
    kind: 'Experiment',
    title: 'When does a key expire?',
    date: '2026-12-28',
    description:
      'Compare INCR and SET on the same counter. Does the time to live change when the value changes?',
    sources: [
      ['EXPIRE command', 'https://redis.io/docs/latest/commands/expire/'],
      ['TTL command', 'https://redis.io/docs/latest/commands/ttl/'],
      [
        'Redis 7.2.4 · setKey',
        'https://github.com/redis/redis/blob/7.2.4/src/db.c#L295-L315',
      ],
    ],
  },
  {
    slug: 'roadmap',
    href: '/roadmap/',
    kind: 'Roadmap',
    title: 'The learning roadmap',
    description:
      'From Redis commands to a Rust server. How I’ll test each milestone.',
    sources: [
      [
        'Redis internals',
        'https://redis.io/docs/latest/operate/oss_and_stack/reference/internals/',
      ],
      ['The Rust Book', 'https://doc.rust-lang.org/book/'],
      ['Tokio Mini-Redis', 'https://github.com/tokio-rs/mini-redis'],
    ],
  },
]

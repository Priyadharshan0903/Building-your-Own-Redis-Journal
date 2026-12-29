// Chapter order also drives the tabs, search, and previous/next links.
export const pages = [
  {
    slug: 'starting-out',
    href: '/',
    tab: 'Whole picture',
    title: 'Building your own Redis in Rust',
    description: 'A client writes a name, then disconnects. How can a second client still read it?',
    sources: [
      ['SET', 'https://redis.io/docs/latest/commands/set/'],
      ['GET', 'https://redis.io/docs/latest/commands/get/'],
      ['Redis persistence', 'https://redis.io/docs/latest/operate/oss_and_stack/management/persistence/'],
    ],
  },
  {
    slug: 'tcp-and-rust',
    href: '/tcp-and-rust/',
    tab: '1. TCP connections',
    title: 'Who answers PING?',
    description: 'A client connects and stays silent for ten seconds. What is the server waiting for?',
    sources: [
      ['TcpListener', 'https://doc.rust-lang.org/std/net/struct.TcpListener.html'],
      ['TcpStream', 'https://doc.rust-lang.org/std/net/struct.TcpStream.html'],
      ['Redis protocol', 'https://redis.io/docs/latest/develop/reference/protocol-spec/'],
    ],
  },
  {
    slug: 'request-loop',
    href: '/request-loop/',
    tab: '2. The request loop',
    title: 'How a server waits for the next command',
    description: 'Start with a loop that counts to three. Then let the person at the keyboard decide when it ends.',
    sources: [
      ['Rust loops', 'https://doc.rust-lang.org/book/ch03-05-control-flow.html#repetition-with-loops'],
      ['Reading a line', 'https://doc.rust-lang.org/std/io/struct.Stdin.html#method.read_line'],
      ['Ownership', 'https://doc.rust-lang.org/book/ch04-01-what-is-ownership.html'],
    ],
  },
  {
    slug: 'string-slices',
    href: '/string-slices/',
    tab: '3. String slices',
    title: 'Where did the newline go?',
    description: 'Press Enter after hello. The input has six bytes, yet the command uses only five.',
    sources: [
      ['String slices', 'https://doc.rust-lang.org/book/ch04-03-slices.html'],
      ['Rust trim()', 'https://doc.rust-lang.org/std/primitive.str.html#method.trim'],
      ['Borrowing', 'https://doc.rust-lang.org/book/ch04-02-references-and-borrowing.html'],
    ],
  },
  {
    slug: 'expiration',
    href: '/expiration/',
    tab: '4. Key expiry',
    title: 'When does a key expire?',
    description: 'Two counters start at one. Both reach two after three seconds. At twelve seconds, only one is left.',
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
    title: 'From a first read to a working server',
    description: 'Use a real Redis instance as a reference. At each stage, make a prediction and find a way to test it.',
    sources: [
      ['Redis internals', 'https://redis.io/docs/latest/operate/oss_and_stack/reference/internals/'],
      ['The Rust Book', 'https://doc.rust-lang.org/book/'],
      ['Tokio Mini-Redis', 'https://github.com/tokio-rs/mini-redis'],
    ],
  },
]

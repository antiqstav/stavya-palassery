// Full-stack, systems, and backend projects that live on GitHub.
// Each point describes what is actually in that repository's code.
export const codeProjects = [
  {
    name: 'HFT Simulator',
    ticker: 'HFT',
    metric: '39K MSG/S',
    tagline: 'A Java limit order book, matching engine, and market-making simulator.',
    points: [
      'Limit order book with price-time priority and an order index, replaying ~39,000 messages a second',
      'Replay driver for historical LOBSTER market data, validated against exchange snapshots',
      'Randomized invariant tests, four queue fill models, and nanosecond latency simulation',
    ],
    stack: ['Java'],
    repo: 'https://github.com/antiqstav/hft-simulator',
    demo: 'hft-simulator',
  },
  {
    name: 'Notra',
    ticker: 'NTRA',
    metric: 'LOCAL AI',
    tagline: 'A 100% local macOS AI study app with hybrid search and page-linked results from uploaded notes.',
    points: [
      'Hybrid keyword and semantic vector search with AI reranking and live-streamed tutor answers',
      'Generates printable study guides, 1-sheet cheat sheets, and mock exams with separate answer keys',
      'Ingests PDFs, scans via offline Apple Vision OCR, and ZIP bundles with built-in SymPy math checking',
    ],
    stack: ['Python', 'FastAPI', 'TypeScript', 'React', 'Electron', 'pgvector'],
    repo: 'https://github.com/antiqstav/notra',
  },
  {
    name: 'Tavs',
    ticker: 'TAVS',
    metric: 'X86-64 JIT',
    tagline: 'A statically typed C++20 programming language, bytecode VM, and JIT runtime for financial computing.',
    points: [
      'Optimizing bytecode compiler, binary verifier, mark-and-sweep GC VM, and in-memory x86-64 W^X JIT',
      'Exact fixed-point dec math with banker’s rounding, explicit conversions, and compile-time @noalloc checks',
      'Zero-copy borrowed host views (view<T>) with a versioned C99 ABI and Python embedding runtime',
    ],
    stack: ['C++20', 'x86-64 JIT', 'C99 ABI', 'Python', 'CMake'],
    repo: 'https://github.com/antiqstav/tavs',
  },
]

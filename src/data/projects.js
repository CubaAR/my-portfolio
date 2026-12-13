export const projects = [
  {
    id: 'nexus-admin-dashboard',
    title: 'Nexus Admin Dashboard',
    tagline:
      'Modular React operations & analytics console with clean state boundaries and responsive data views.',
    category: 'Frontend',
    year: '2026',
    coverImage: '/covers/nexus.svg',
    stack: ['React.js', 'Tailwind CSS', 'Modular Architecture', 'Vercel'],
    liveUrl: '',
    repoUrl: 'https://github.com/CubaAR/nexus-admin-dashboard',
    problem:
      'Operations dashboards often degrade into tightly coupled monoliths with prop drilling and inconsistent table states.',
    solution:
      'Organized features into strict domain folders with decoupled custom hooks, composable KPI cards, and reusable table primitives.',
    metrics: [
      'Modular component files kept lean with clean separation of layout and state',
      'Zero-prop-drilling domain hooks with keyboard-accessible table controls',
    ],
    architectureNote:
      'Designed around strict feature-folder boundaries, composable KPI cards, and reusable data-table primitives optimized for Vercel SPA routing.',
    highlights: [
      'Structured domain modules with decoupled hooks, layout shells, and zero-prop-drilling state flow.',
      'Implemented responsive multi-breakpoint navigation, searchable metrics tables, and keyboard-accessible controls.',
      'Configured automated SPA routing and production asset optimization on Vercel.',
    ],
  },
  {
    id: 'job-finder-crm',
    title: 'OfferPath – Job Finder & Application CRM',
    tagline:
      'Pipeline CRM with Kanban/table views, Recharts funnel analytics, and instant Demo Mode.',
    category: 'Full-Stack',
    year: '2026',
    coverImage: '/covers/jobfinder.svg',
    stack: ['React 19', 'Tailwind CSS', 'Supabase PostgreSQL', 'Recharts', 'React Hook Form'],
    liveUrl: '',
    repoUrl: 'https://github.com/CubaAR/offer-path',
    problem:
      'Tracking multi-stage applications across spreadsheets obscures funnel bottlenecks and blocks instant recruiter previews behind login walls.',
    solution:
      'Built synchronized Kanban and tabular pipeline views backed by Supabase PostgreSQL, paired with a zero-auth client-side Demo Mode.',
    metrics: [
      'Instant zero-signup Demo Mode sandbox with preloaded pipeline analytics',
      'Dual Kanban & table views synchronized with Recharts conversion funnels',
    ],
    architectureNote:
      'React 19 + Tailwind CSS frontend backed by Supabase PostgreSQL row-level security, with an isolated client-side Demo Mode adapter.',
    highlights: [
      'Built dual Kanban and tabular pipeline views with stage conversion charts powered by Recharts.',
      'Connected Supabase PostgreSQL schemas with auth-scoped queries and skill-match scoring badges.',
      'Shipped a zero-signup Demo Mode preloaded with realistic application data for instant walkthroughs.',
    ],
  },
  {
    id: 'tracelens-observability',
    title: 'TraceLens — API Observability Console',
    tagline:
      'MERN distributed trace waterfall and real-time P95/P99 latency analytics console.',
    category: 'Full-Stack',
    year: '2026',
    coverImage: '/covers/tracelens.svg',
    stack: ['React 19', 'Node.js', 'MongoDB', 'TanStack Virtual', 'Recharts'],
    liveUrl: '',
    repoUrl: 'https://github.com/cubaar',
    problem:
      'Rendering thousands of nested distributed trace spans in the DOM causes severe main-thread jank and slow latency aggregation.',
    solution:
      'Paired TanStack Virtual row virtualization with memoized timeline scales and server-side MongoDB $percentile aggregation pipelines.',
    metrics: [
      'Smooth 60fps scrolling across 10k+ virtualized trace waterfall spans',
      'Server-side P50/P95/P99 percentile aggregation via MongoDB pipelines',
    ],
    architectureNote:
      'Full-stack MERN observability platform pairing MongoDB $percentile aggregation pipelines with a virtualized React 19 trace waterfall.',
    highlights: [
      'Rendered thousands of spans at 60fps using TanStack Virtual row virtualization and memoized timeline scales.',
      'Computed server-side P50/P95/P99 latency distributions via MongoDB $percentile aggregation stages.',
      'Visualized endpoint throughput, error spikes, and span breakdown charts with Recharts.',
    ],
  },
];

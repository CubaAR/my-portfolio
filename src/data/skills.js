export const skillGroups = [
  {
    id: 'frontend',
    title: 'Frontend Core',
    badge: 'Core',
    items: [
      {
        name: 'React.js',
        usage: 'Component-driven UI architecture across REALLIST, Nexus, Job Finder & TraceLens',
        matchTerms: ['React.js', 'React 19', 'React'],
      },
      {
        name: 'JavaScript (ES6+)',
        usage: 'Async data flows, modular utilities & predictable client-side state logic',
        matchTerms: ['JavaScript', 'React', 'Modular Architecture'],
      },
      {
        name: 'HTML5',
        usage: 'Semantic landmarks, accessible form controls & keyboard navigation',
        matchTerms: ['HTML5', 'React'],
      },
      {
        name: 'CSS3',
        usage: 'Responsive grid/flex layouts, crisp spacing & fluid typographic hierarchy',
        matchTerms: ['CSS3', 'Tailwind CSS'],
      },
      {
        name: 'Tailwind CSS',
        usage: 'Utility-first design systems across REALLIST & production React builds',
        matchTerms: ['Tailwind CSS'],
      },
      {
        name: 'React Hook Form',
        usage: 'Schema-driven client validation in REALLIST & Job Finder CRM',
        matchTerms: ['React Hook Form'],
      },
    ],
  },
  {
    id: 'tooling',
    title: 'Integration & Tooling',
    badge: 'Workflow',
    items: [
      {
        name: 'REST API Integration',
        usage: 'Endpoint wiring, optimistic states & resilient error handling in REALLIST',
        matchTerms: ['REST APIs', 'Supabase', 'MERN', 'Node.js'],
      },
      {
        name: 'Git',
        usage: 'Feature branching, clean rebases & disciplined commit history',
        matchTerms: ['Git'],
      },
      {
        name: 'GitHub',
        usage: 'Pull requests, peer reviews & structured repository workflows',
        matchTerms: ['GitHub'],
      },
      {
        name: 'Docker',
        usage: 'Containerized local environments and deployment builds for SINAPSE',
        matchTerms: ['Docker'],
      },
      {
        name: 'Podman',
        usage: 'Rootless container runs and isolated multi-service verification',
        matchTerms: ['Podman', 'Docker'],
      },
    ],
  },
  {
    id: 'backend',
    title: 'Backend — Exploring',
    badge: 'Exploring',
    items: [
      {
        name: 'Node.js (Basics)',
        usage: 'Building Express REST routes and lightweight API services',
        matchTerms: ['Node.js', 'MERN'],
      },
      {
        name: 'Python (Basics)',
        usage: 'Frappe server scripts and workflow automation in SINAPSE',
        matchTerms: ['Python'],
      },
      {
        name: 'MySQL (Basics)',
        usage: 'Relational queries and schema inspection across SINAPSE ERP data',
        matchTerms: ['MySQL', 'PostgreSQL', 'Supabase'],
      },
    ],
  },
];

export const engineeringHighlights = [
  {
    label: 'Responsive Architecture',
    detail:
      'Consistent layouts across mobile, tablet, and desktop breakpoints with zero horizontal overflow.',
  },
  {
    label: 'Component Boundaries',
    detail:
      'Modular React primitives with clear separation of presentation, hooks, and predictable props.',
  },
  {
    label: 'Form & State Flows',
    detail:
      'Structured client-side validation, accessible error feedback, and reliable submission states.',
  },
  {
    label: 'Render Discipline',
    detail:
      'Lean component trees, mindful re-render control, and responsive UIs on data-heavy views.',
  },
];

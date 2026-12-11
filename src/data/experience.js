export const experienceRole = {
  role: 'Frontend Developer',
  company: 'Blue Fire Experts (BFX Infotech)',
  period: 'Sept 2025 — Present',
  location: 'Trichy, Tamil Nadu',
  summary:
    'Engineering modular React.js applications and delivering live enterprise healthcare ERP workflows across production environments.',
  projects: [
    {
      id: 'reallist-rebuild',
      name: 'REALLIST — Web Platform Rebuild',
      badge: 'React SPA',
      scope: 'Frontend Architecture & REST Integration',
      highlights: [
        {
          text: 'Rebuilt a legacy web product into a modern, modular React single-page application with clear component boundaries.',
        },
        {
          text: 'Authored reusable, responsive UI primitives with Tailwind CSS for consistent behavior across desktop and mobile viewports.',
        },
        {
          text: 'Wired RESTful API endpoints with predictable loading/error handling and structured client-side validation via React Hook Form.',
        },
        {
          text: 'Improved maintainability and rendering responsiveness by separating presentation from data-fetching logic.',
        },
      ],
      stack: ['React.js', 'JavaScript (ES6+)', 'Tailwind CSS', 'React Hook Form', 'REST APIs'],
    },
    {
      id: 'sinapse-hms',
      name: 'SINAPSE — Hospital Management System',
      badge: 'Live Production',
      scope: 'Enterprise Healthcare ERP & Workflows',
      highlights: [
        {
          text: 'Delivered an end-to-end hospital management platform running in live clinical production environments.',
        },
        {
          prefix: 'Configured and customized core clinical modules spanning ',
          emphasis: 'Outpatient (OP), Inpatient (IP), Pharmacy, and Billing',
          suffix: ' workflows.',
        },
        {
          prefix: 'Implemented granular ',
          emphasis: 'role-based access permissions',
          suffix:
            ' and stage lockdowns tailored to Doctors, Nursing Staff, Pharmacy, and Billing teams.',
        },
        {
          text: 'Built custom UI extensions, clinical print/document layouts, and containerized Docker workflows for deployment.',
        },
      ],
      stack: ['ERPNext', 'Frappe Framework', 'ERPNext Healthcare', 'Docker', 'Python', 'MySQL'],
    },
  ],
};

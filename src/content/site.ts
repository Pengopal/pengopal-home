/**
 * Main site copy and links. Interactive examples live in showcase.ts.
 * Never add: Pakistan / time zones, testimonials, client logos, invented stats, reply-time promises.
 * GitHub links only for a project's own public repository. Project facts come from its README.
 */

export type Anchor = `#${string}`;
export interface Cta { label: string; href: Anchor }
export interface Service {
  id: 'web' | 'ai' | 'identity';
  title: string;
  outcome: string;
  deliverables: string[];
}

export interface SectionHeading { eyebrow: string; title: string; highlight: string }
export interface Project {
  id: string;
  name: string;
  tagline: string;
  summary: string;
  architecture: string;
  stack: string[];
  logo: { src: string; width: number; height: number; alt: string };
  pitch: string;
  stats: { value: string; label: string }[];
  tiers?: { name: string; body: string }[];
  links: { demo?: { label: string; href: string }; code?: { label: string; href: string } };
  shots: { src: string; alt: string; width: number; height: number; role: 'main' | 'back' | 'front' }[];
}

/** Shared with the contact Worker, which must not import anything Vite-specific. */
export const TIMELINES = ['As soon as possible', '1–3 months', '3+ months', 'Just exploring'] as const;
export type Timeline = (typeof TIMELINES)[number];

export interface Site {
  meta: { title: string; description: string; url: string };
  nav: { label: string; href: Anchor }[];
  hero: { lead: string; highlight: string; sub: string; primary: Cta; secondary: Cta };
  services: Service[];
  projects: Project[];
  sections: { work: string; services: SectionHeading; process: SectionHeading };
  process: { steps: { title: string; body: string; detail: string }[]; note: string };
  contact: {
    heading: string;
    line: string;
    email: 'hello@pengopal.com';
    timelines: typeof TIMELINES;
    turnstileSiteKey: string;
    labels: { name: string; email: string; message: string; timeline: string; timelineEmpty: string; send: string; sending: string; trap: string };
    preferEmail: string;
    success: { heading: string; body: string };
    failed: string;
    failedLink: string;
    spamCheckFailed: string;
    errors: { name: string; email: string; message: string; timeline: string };
    band: { title: string; line: string; orEmail: string; afterEmail: string; dialogTitle: string; close: string };
  };
  brand: { name: 'Pengopal'; logoAlt: string; ogImageAlt: string; copyrightMark: string };
  footer: { company: 'Pengopal Technologies'; linkedin: 'https://www.linkedin.com/company/pengopal-technologies'; linkedinLabel: string };
  notFound: { title: string; heading: string; body: string; home: string };
  a11y: { skip: string; navLabel: string; menu: string; themeToggle: string; home: string };
}

const SUB =
  'Pengopal is a founder-led studio building web apps, AI features, and secure multi-tenant SaaS — from first commit to production.';

/** Cloudflare's documented always-pass test key; the real key comes from PUBLIC_TURNSTILE_SITE_KEY. */
const TURNSTILE_TEST_SITE_KEY = '1x00000000000000000000AA';

export const site: Site = {
  meta: {
    title: 'Pengopal — Software and AI, built end to end',
    description: SUB,
    url: 'https://pengopal.com/',
  },
  nav: [
    { label: 'Work', href: '#work' },
    { label: 'Services', href: '#services' },
    { label: 'Process', href: '#how-we-work' },
  ],
  hero: {
    lead: 'Software and AI,',
    highlight: 'built end to end.',
    sub: 'We design, build and run web apps, AI tools and secure SaaS products.',
    primary: { label: 'Start a project', href: '#contact' },
    secondary: { label: 'Explore our work', href: '#work' },
  },
  services: [
    {
      id: 'web',
      title: 'Web apps & SaaS',
      outcome: 'Take a web app from its first screen to production.',
      deliverables: ['React + TypeScript frontends', 'NestJS or FastAPI backends', 'Postgres and Docker deploys'],
    },
    {
      id: 'ai',
      title: 'AI features',
      outcome: 'Help users find answers in your documents and check the sources.',
      deliverables: ['RAG search over your documents', 'Chat assistants', 'Document extraction, including Arabic'],
    },
    {
      id: 'identity',
      title: 'Identity & access',
      outcome: 'Give each customer a secure workspace with its own sign-in and permissions.',
      deliverables: ['Keycloak SSO', 'Organizations and role-based access', 'Enterprise SSO for your customers'],
    },
  ],
  projects: [
    {
      id: 'peng-employee',
      name: 'PengEmployee',
      tagline: 'Who should you hire first?',
      summary: 'Describe your business to get a hiring plan with local wages and yearly costs for each role in Canada, the US or the UK.',
      architecture: 'A Cloudflare Worker searches occupations by country. A language model ranks the matches and explains the choices. The app calculates costs from published wage data stored in D1.',
      stack: ['React', 'TypeScript', 'Cloudflare Workers', 'Workers AI', 'D1'],
      logo: { src: '/work/peng-employee/logo-dark.svg', width: 308, height: 58, alt: 'PengEmployee' },
      pitch:
        'Who to hire first, what they earn near you, and what they really cost, for small businesses in Canada, the US and the UK. A few sentences about the business become an ordered hiring plan with local wages and the full yearly cost, from official government data.',
      stats: [
        { value: '3', label: 'countries: Canada, the US and the UK' },
        { value: '2', label: 'ways to plan: ranked or by budget' },
        { value: '0', label: 'numbers made up by the AI' },
      ],
      tiers: [
        { name: 'Ranked', body: 'Who to hire first, next and as you grow, each with a one-line reason.' },
        { name: 'Budget', body: 'Say what you can spend a month or a year, and see which roles fit now and which wait.' },
      ],
      links: {
        demo: { label: 'Live demo', href: 'https://employee.pengopal.com' },
        code: { label: 'View code', href: 'https://github.com/Pengopal/peng-employee' },
      },
      shots: [
        { src: '/work/peng-employee/plan.webp', alt: 'A hiring plan for a bakery in Halifax: bakers first, with the local wage range and the yearly cost', width: 800, height: 500, role: 'main' },
        { src: '/work/peng-employee/landing.webp', alt: 'PengEmployee home: know who to hire first and what they will cost, with an example plan for a retail bakery', width: 800, height: 500, role: 'back' },
        { src: '/work/peng-employee/budget.webp', alt: 'Plan at a glance for a taco truck in Austin: the hires fit within a yearly budget, with save, print and start-over buttons', width: 400, height: 457, role: 'front' },
      ],
    },
    {
      id: 'peng-opa',
      name: 'PengOPA',
      tagline: 'Write a rule. Test a decision.',
      summary: 'Operations teams set discounts and access rules in plain language. Your app gets a decision in one API call.',
      architecture: 'The editor stores rules as structured data. When you publish, the API compiles them to Rego and sends them to Open Policy Agent. Each decision goes into an audit log.',
      stack: ['React', 'NestJS', 'Open Policy Agent', 'PostgreSQL'],
      logo: { src: '/work/peng-opa/logo-dark.svg', width: 228, height: 58, alt: 'PengOPA' },
      pitch:
        'Business rules and access policies, decided in milliseconds. A multi-tenant policy manager built on Open Policy Agent: ops staff write rules as plain sentences, and your systems ask one endpoint for the decision.',
      stats: [
        { value: '9', label: 'ready-made policy templates' },
        { value: '3', label: 'roles: owner, editor and viewer' },
        { value: '1', label: 'HTTPS call for every decision' },
      ],
      tiers: [
        { name: 'For ops staff', body: 'Build rules as sentences, try them on real inputs, then publish. Every version can be compared or rolled back.' },
        { name: 'For engineers', body: 'One call returns allow or deny, the reason and any results, such as a discount. No Rego to write.' },
      ],
      links: {
        demo: { label: 'Live demo', href: 'https://opa.pengopal.com' },
        code: { label: 'View code', href: 'https://github.com/Pengopal/peng-opa' },
      },
      shots: [
        { src: '/work/peng-opa/home.webp', alt: 'PengOPA home: decisions today, allow rate, live policies, response time and a 14-day decision chart', width: 800, height: 500, role: 'main' },
        { src: '/work/peng-opa/editor.webp', alt: 'The policy editor: a checkout discount written as rules with conditions and outcomes', width: 800, height: 500, role: 'back' },
        { src: '/work/peng-opa/try-it.webp', alt: 'The Try it panel: a sample order is allowed with the gold loyalty discount', width: 400, height: 470, role: 'front' },
      ],
    },
    {
      id: 'peng-lift',
      name: 'PengLift',
      tagline: 'Which elevator should come for you?',
      summary: 'Two towers get the same passengers but use different dispatch rules. Watch the queues build and see which rule keeps people waiting less.',
      architecture: 'The simulation engine has no rendering code, so tests run it directly. It sends the same seeded passengers to both towers, and Three.js draws them. Without WebGL, a canvas renderer takes over. The site is static files on Cloudflare Workers.',
      stack: ['TypeScript', 'Three.js', 'Vite', 'Cloudflare Workers'],
      logo: { src: '/work/peng-lift/logo-dark.svg', width: 36, height: 36, alt: 'PengLift' },
      pitch:
        'Press the call button and a dispatcher decides which car comes. PengLift makes that choice visible: two algorithms run side by side in 3D on the same passengers, with live waits, ride times and travel.',
      stats: [
        { value: '9', label: 'dispatch algorithms to compare' },
        { value: '5', label: 'traffic patterns, from morning rush to manual calls' },
        { value: '0', label: 'accounts or servers: it all runs in the browser' },
      ],
      tiers: [
        { name: 'Watch and compare', body: 'Change the floors, cars and traffic, or send your own rider. A live ranking covers all nine algorithms.' },
        { name: 'Learn each algorithm', body: 'Every algorithm has a page with a step-by-step animation, a worked example and its trade-offs.' },
      ],
      links: {
        demo: { label: 'Live demo', href: 'https://lift.pengopal.com' },
        code: { label: 'View code', href: 'https://github.com/Pengopal/peng-lift' },
      },
      shots: [
        { src: '/work/peng-lift/simulator.webp', alt: 'PengLift: two voxel towers side by side, one using Nearest Car and one using Destination Dispatch, with the average wait above each', width: 800, height: 500, role: 'main' },
        { src: '/work/peng-lift/compare.webp', alt: 'The Compare page: average wait over time for both towers, and a ranking of all nine algorithms', width: 800, height: 500, role: 'back' },
        { src: '/work/peng-lift/phone.webp', alt: 'PengLift on a phone: the Nearest Car tower with its wait, waiting and served counts', width: 400, height: 426, role: 'front' },
      ],
    },
    {
      id: 'peng-synth',
      name: 'PengSynth',
      tagline: 'Share the patterns. Protect the people.',
      summary: 'Turn a CSV of real people into one of invented people, right in your browser. You choose how strongly each person is protected.',
      architecture: 'A Rust engine, compiled to WebAssembly, runs in a Web Worker. It counts the real rows, adds noise to the counts and builds new rows from those counts alone. The app blocks outgoing connections and keeps working offline. The site is static files on Cloudflare Workers.',
      stack: ['Rust', 'WebAssembly', 'TypeScript', 'React', 'Astro', 'Cloudflare Workers'],
      logo: { src: '/work/peng-synth/logo-dark.svg', width: 32, height: 32, alt: 'PengSynth' },
      pitch:
        'Taking the names out of a file doesn’t hide the people in it. PengSynth makes a synthetic copy instead, with differential privacy: a mathematical limit on what the result can reveal about any one person.',
      stats: [
        { value: '3', label: 'privacy levels: strict, balanced and detailed' },
        { value: '500,000', label: 'synthetic rows at most in one file' },
        { value: '0', label: 'files uploaded: it all runs in the browser' },
      ],
      tiers: [
        { name: 'What you get', body: 'A CSV with the same columns, invented names and IDs, an accuracy estimate for each column, and a data sheet that explains how it was made.' },
        { name: 'Know the limits', body: 'It suits files with 1,000 rows or more. Rare values are grouped together, and fine detail can fade.' },
      ],
      links: {
        demo: { label: 'Live demo', href: 'https://synth.pengopal.com' },
        code: { label: 'View code', href: 'https://github.com/Pengopal/peng-synth' },
      },
      shots: [
        { src: '/work/peng-synth/find-nadia.webp', alt: 'Can you find Nadia in the data? Three facts narrow a file of 20,000 clinic visits down to one row, which shows her diagnosis', width: 800, height: 500, role: 'main' },
        { src: '/work/peng-synth/result.webp', alt: 'The finished synthetic file: a preview of the invented rows, with buttons to download the CSV and its data sheet', width: 800, height: 500, role: 'back' },
        { src: '/work/peng-synth/privacy.webp', alt: 'The privacy summary: someone who knows every other row can guess whether a person was in the file at most 64 times in 100', width: 400, height: 433, role: 'front' },
      ],
    },
    {
      id: 'tenantry',
      name: 'Tenantry',
      tagline: 'One app, a workspace for every team.',
      summary: 'Give each customer a branded sign-in screen, single sign-on and control over who can access their workspace.',
      architecture: 'The subdomain identifies the workspace. A NestJS guard checks the sign-in token against that workspace. PostgreSQL row-level security enforces the same boundary when the app reads or writes data.',
      stack: ['React', 'NestJS', 'Keycloak', 'PostgreSQL'],
      logo: { src: '/work/tenantry/logo-dark.svg', width: 141, height: 32, alt: 'Tenantry' },
      pitch:
        'Multi-tenant sign-in, teams and branding for SaaS, built on Keycloak. Two tiers on one codebase, with isolation enforced at the token, the API and the database.',
      stats: [
        { value: '34', label: 'isolation guarantees tested in CI' },
        { value: '2', label: 'tiers: shared realm or a realm each' },
        { value: '1', label: 'codebase for both tiers' },
      ],
      tiers: [
        { name: 'Standard', body: 'Organizations in one shared realm. Cheap, instant, one sign-on.' },
        { name: 'Enterprise', body: 'A realm of their own, with apps, security rules and directory sync.' },
      ],
      links: {
        demo: { label: 'Live demo', href: 'https://tenantry.pengopal.com' },
        code: { label: 'View code', href: 'https://github.com/mfurqanwork/tenantry-keycloak-multitenancy' },
      },
      shots: [
        { src: '/work/tenantry/home.webp', alt: 'Tenantry home: workspace numbers for people, invites and projects, and the latest projects', width: 800, height: 444, role: 'main' },
        { src: '/work/tenantry/search.webp', alt: 'Tenantry search across pages, people and projects', width: 800, height: 500, role: 'back' },
        { src: '/work/tenantry/login-branded.webp', alt: "A workspace's own branded sign-in page, with company login first", width: 400, height: 388, role: 'front' },
      ],
    },
  ],
  sections: {
    work: 'Selected work',
    services: { eyebrow: 'Services', title: 'What we build', highlight: 'for you.' },
    process: { eyebrow: 'How we work', title: 'From first call to', highlight: 'production.' },
  },
  process: {
    steps: [
      { title: 'Discovery call', body: 'Understand the product, users and constraints.', detail: 'We walk through one real user journey and decide what the first release needs to do.' },
      { title: 'Plan & estimate', body: 'Written scope, milestones and price before any code.', detail: 'You review the scope, what each milestone delivers and how we will check that it works.' },
      { title: 'Weekly builds', body: 'Working software every week, with a short written update.', detail: 'Try each change as we build it. Your feedback shapes the next milestone.' },
      { title: 'Launch & support', body: 'Deploy, hand over, and stay on for fixes and next steps.', detail: 'We walk you through the deployment and agree on what support you need after launch.' },
    ],
    note: 'You work directly with the engineer building your product.',
  },
  contact: {
    heading: 'Start a project',
    line: "Tell us what you're building.",
    email: 'hello@pengopal.com',
    timelines: TIMELINES,
    turnstileSiteKey: import.meta.env?.PUBLIC_TURNSTILE_SITE_KEY ?? TURNSTILE_TEST_SITE_KEY,
    labels: {
      name: 'Name',
      email: 'Email',
      message: 'What are you building?',
      timeline: 'Timeline',
      timelineEmpty: 'Select…',
      send: 'Send',
      sending: 'Sending…',
      trap: 'Website',
    },
    preferEmail: 'Prefer email?',
    success: { heading: 'Thanks — message received.', body: "We'll read it and get back to you by email." },
    failed: "Your message didn't send.",
    failedLink: 'Email it to us instead',
    spamCheckFailed: "The spam check couldn't load, so the form can't send right now.",
    band: {
      title: 'Have a project in mind?',
      line: "Tell us what you're building.",
      orEmail: 'Or email',
      afterEmail: '.',
      dialogTitle: 'Start a project',
      close: 'Close',
    },
    errors: {
      name: 'Please enter your name (up to 120 characters).',
      email: 'Please enter a valid email address.',
      message: 'Please tell us what you are building (up to 4000 characters).',
      timeline: 'Please choose a timeline from the list.',
    },
  },
  brand: { name: 'Pengopal', logoAlt: 'Pengopal', ogImageAlt: 'Pengopal logo on deep navy', copyrightMark: '©' },
  footer: {
    company: 'Pengopal Technologies',
    linkedin: 'https://www.linkedin.com/company/pengopal-technologies',
    linkedinLabel: 'LinkedIn',
  },
  notFound: {
    title: 'Page not found — Pengopal',
    heading: 'This page swam off.',
    body: 'The link may be old, or the address mistyped.',
    home: 'Back to the homepage',
  },
  a11y: { skip: 'Skip to content', navLabel: 'Primary', menu: 'Menu', themeToggle: 'Dark theme', home: 'Pengopal home' },
};

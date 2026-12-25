// Illustrative client-side examples. Real product links and screenshots live in site.ts.
export const checkout = {
  title: 'Checkout discount',
  tiers: ['Gold', 'Silver', 'Bronze'],
  ruleTier: 'Required customer tier',
  threshold: 'Minimum order in dollars',
  discount: 'Discount percentage',
  testTier: 'Test customer tier',
  total: 'Test order in dollars',
  run: 'Run',
  example: 'Test order',
  allowed: 'Allowed',
  declined: 'No match',
  updated: 'Run the updated rule',
};

export const bakery = {
  title: 'Hiring plan',
  location: 'Halifax, Canada',
  role: 'Baker',
  pay: 'Hourly wage (CAD)',
  hours: 'Hours per week',
  estimate: 'Yearly wages',
  note: 'Sample bakery budget for 52 weeks, before employer costs.',
};

/** Three parked cars in an eight-floor building, scored by PengLift's own rules (peng-lift/src/simulation.ts). */
export const lift = {
  title: 'Which car comes?',
  rules: 'Dispatch algorithm',
  nearest: 'Nearest Car',
  zoning: 'Static Zoning',
  floor: 'Rider waiting on floor',
  floors: 8,
  /** The floor each car is parked on. */
  cars: [7, 1, 4],
  note: {
    nearest: 'The closest car answers.',
    zoning: 'Each car serves its own band: floors 2–4, 5–6 and 7–8.',
  },
};

/** The clinic example from PengSynth's homepage. The counts come from its engine (peng-synth/web/src/content/hero-data.json). */
export const nadia = {
  title: 'Can you find Nadia?',
  files: 'Which file to look in',
  real: 'Real file',
  synthetic: 'Synthetic copy',
  every: 'Every row in the file',
  facts: ['She lives in M4C', 'She was born in 1987', 'She’s a woman'],
  /** Rows that fit, indexed by the ticked facts as bits: 1 for the first fact, 2 for the second, 4 for the third. */
  counts: {
    real: [20000, 1606, 223, 9, 10556, 831, 110, 1],
    synthetic: [20043, 1599, 232, 13, 10552, 835, 145, 8],
  },
  found: {
    real: { result: '1 row fits, so it’s hers', note: 'The file has no names, but this row shows her diagnosis.' },
    synthetic: { result: '8 rows fit, and none is hers', note: 'PengSynth invented every row in this copy.' },
  },
  more: 'Tick every fact you know about her.',
  fictional: 'Nadia and her clinic are fictional.',
};

export const workspace = {
  title: 'Workspace branding',
  select: 'Choose a sample workspace',
  preview: 'Sign-in preview',
  login: 'Continue with',
  companies: [
    { name: 'Acme', provider: 'Acme SSO', domain: 'acme.example', symbol: 'A' },
    { name: 'Orbit', provider: 'Orbit SSO', domain: 'orbit.example', symbol: 'O' },
  ],
};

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

// ─────────────────────────────────────────────────────────────
// PRICING: edit everything marked [EDIT] before relying on it.
// These are placeholders, not real prices or commitments.
// Each package's "Request a quote" button pre-fills the quote form.
// ─────────────────────────────────────────────────────────────

export type Plan = {
  id: string;
  name: string;
  for: string;
  price: string;       // [EDIT] e.g. 'From £495'
  priceNote: string;
  pages: string;       // [EDIT]
  revisions: string;   // [EDIT]
  delivery: string;    // [EDIT]
  features: string[];
  featured?: boolean;
};

export const PLANS: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    for: 'A simple, professional presence for new or small businesses.',
    price: '£XXX',
    priceNote: 'one-off, placeholder',
    pages: 'Up to X pages',
    revisions: 'X rounds of revisions',
    delivery: 'Around X weeks',
    features: ['Custom, mobile-first design', 'Contact form to your inbox', 'SEO basics: titles, descriptions, sitemap', 'Set up on your own domain'],
  },
  {
    id: 'business',
    name: 'Business',
    for: 'The complete package for businesses that want more enquiries.',
    price: '£XXX',
    priceNote: 'one-off, placeholder',
    pages: 'Up to X pages',
    revisions: 'X rounds of revisions',
    delivery: 'Around X weeks',
    features: ['Everything in Starter', 'Quote or booking enquiry form', 'Google Business Profile setup', 'Help writing your page content'],
    featured: true,
  },
  {
    id: 'premium',
    name: 'Premium',
    for: 'For larger sites, extra features or a fully tailored build.',
    price: '£XXX',
    priceNote: 'one-off, placeholder',
    pages: 'X+ pages',
    revisions: 'X rounds of revisions',
    delivery: 'Around X weeks',
    features: ['Everything in Business', 'Extra features (e.g. gallery, menus, bookings)', 'Local SEO page structure', 'Priority support after launch'],
  },
];

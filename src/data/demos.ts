// ─────────────────────────────────────────────────────────────
// Demonstration website designs.
// These are NOT real clients or real businesses. This list powers:
//   • the portfolio cards (src/components/Portfolio.astro)
//   • the screenshot previews (src/components/Mockup.astro)
//   • the business types on the contact form (src/pages/contact.astro)
// Each demo is its own page: src/pages/work/cafe.astro, trades.astro, salon.astro.
// Screenshots live in src/assets/demos/screens/{slug}-{desktop,mobile}.png.
// Phone numbers use Ofcom's 01632 960xxx range, reserved for fiction.
// ─────────────────────────────────────────────────────────────

export type DemoKind = 'cafe' | 'trades' | 'salon';

export type Demo = {
  slug: DemoKind;
  category: string;     // portfolio heading
  businessType: string; // value pre-selected on the quote form
  name: string;         // fictional business name
  url: string;          // fake address shown in the browser bar
  summary: string;      // one-line portfolio description
  stage: string;        // background colour behind the preview
};

export const DEMOS: Demo[] = [
  {
    slug: 'cafe',
    category: 'Cafés & Restaurants',
    businessType: 'Café or restaurant',
    name: 'Marlow & Crumb',
    url: 'marlowandcrumb.veniso.co.uk',
    summary: 'A warm, editorial site for a neighbourhood café, with a chalkboard of today’s specials, a printed-style menu and a live “open now” badge.',
    stage: '#efe4d2',
  },
  {
    slug: 'trades',
    category: 'Trades & Home Services',
    businessType: 'Trades or home services',
    name: 'Hartley Plumbing & Heating',
    url: 'hartleyplumbing.veniso.co.uk',
    summary: 'A bold, practical site for a local plumber, built to get calls: a quote form in the hero, clear “from” prices and a call button that follows you.',
    stage: '#0b1f3a',
  },
  {
    slug: 'salon',
    category: 'Hair, Beauty & Wellbeing',
    businessType: 'Hair, beauty or wellbeing',
    name: 'Maison Elm',
    url: 'maisonelm.veniso.co.uk',
    summary: 'A calm, minimal site for an independent salon, with a tabbed price list by stylist level, the team, and a simple booking flow.',
    stage: '#ece5db',
  },
];

export const demoBySlug = (slug: DemoKind) => DEMOS.find((d) => d.slug === slug)!;

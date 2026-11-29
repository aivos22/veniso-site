// ─────────────────────────────────────────────────────────────
// Demonstration website designs.
// These are NOT real clients or real businesses. Each one powers:
//   • the drawn mockups (src/components/Mockup.astro)
//   • the portfolio cards (src/components/Portfolio.astro)
//   • a standalone demo page at /work/<slug>/ (src/pages/work/[slug].astro)
// Phone numbers use Ofcom's 01632 960xxx range, reserved for fiction.
// ─────────────────────────────────────────────────────────────

export type DemoKind = 'cafe' | 'trades' | 'salon';

export type Demo = {
  slug: DemoKind;
  category: string;          // portfolio heading
  businessType: string;      // value pre-selected on the quote form
  name: string;              // fictional business name
  url: string;               // fake address shown in the browser bar
  summary: string;           // portfolio description
  features: string[];        // portfolio bullet points
  // Text used in the drawn mockups
  headline: string;
  sub: string;
  cta: string;
  cards: string[];
  icon: string;              // inner SVG (24×24 viewBox, stroke icon)
  // Look and feel of the demo
  theme: {
    bg: string;
    surface: string;
    ink: string;
    muted: string;
    accent: string;
    accentInk: string;       // text colour on accent buttons
    picFrom: string;
    picTo: string;
    font: 'serif' | 'sans';
  };
  // Standalone demo page content
  page: {
    intro: string;
    about: string;
    highlights: { title: string; text: string }[];
    offerTitle: string;
    offerIntro: string;
    offer: { name: string; detail: string; price?: string }[];
    hours: { days: string; time: string }[];
    phone: string;
    phoneHref: string;
    address: string;
    form?: boolean;          // show a demo enquiry form
  };
};

export const DEMOS: Demo[] = [
  {
    slug: 'cafe',
    category: 'Cafés & Restaurants',
    businessType: 'Café or restaurant',
    name: 'The Corner Café',
    url: 'cornercafe.co.uk',
    summary:
      'A warm, inviting site for an independent café, built around what hungry visitors look for first: the menu, opening times and how to find you.',
    features: ['Menu that is easy to read on a phone', 'Opening times and directions up front', 'Warm, characterful branding'],
    headline: 'Fresh coffee & homemade cakes',
    sub: 'Open 7 days on the High Street',
    cta: 'See the menu',
    cards: ['Breakfast', 'Lunch', 'Cakes'],
    icon: '<path d="M4 8h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V8Z"/><path d="M16 9h1.5a2.5 2.5 0 0 1 0 5H16"/><path d="M8 2.5c-.6.8-.6 1.7 0 2.5M12 2.5c-.6.8-.6 1.7 0 2.5"/>',
    theme: {
      bg: '#f7f1e8',
      surface: '#fffaf3',
      ink: '#2b1d14',
      muted: '#6b5547',
      accent: '#6b3e26',
      accentInk: '#ffffff',
      picFrom: '#a0714f',
      picTo: '#3b2416',
      font: 'serif',
    },
    page: {
      intro: 'Locally roasted coffee, breakfasts cooked to order and cakes baked fresh every morning, right on the High Street.',
      about:
        'The Corner Café is a relaxed neighbourhood spot for a slow breakfast, a quick lunch or a coffee and a slice of something sweet. Dogs, laptops and pushchairs are all welcome.',
      highlights: [
        { title: 'Baked every morning', text: 'Cakes, scones and pastries made in our own kitchen.' },
        { title: 'Locally roasted', text: 'Coffee from a small roaster down the road.' },
        { title: 'Everyone welcome', text: 'Step-free access, high chairs and a dog-friendly corner.' },
      ],
      offerTitle: 'On the menu',
      offerIntro: 'A taste of what you will find on the counter. Ask about today’s specials.',
      offer: [
        { name: 'Full breakfast', detail: 'Eggs, bacon, sausage, mushrooms, toast', price: '£9.50' },
        { name: 'Smashed avocado', detail: 'On sourdough with chilli and lime', price: '£7.95' },
        { name: 'Soup of the day', detail: 'With fresh bread and butter', price: '£6.50' },
        { name: 'Toasted sandwiches', detail: 'Ham & cheese, tuna melt or veggie', price: '£6.95' },
        { name: 'Homemade cakes', detail: 'A rotating selection, baked daily', price: '£3.75' },
        { name: 'Flat white', detail: 'Oat, soya and almond milk available', price: '£3.20' },
      ],
      hours: [
        { days: 'Monday – Friday', time: '7:30 am – 4:00 pm' },
        { days: 'Saturday', time: '8:00 am – 4:00 pm' },
        { days: 'Sunday', time: '9:00 am – 3:00 pm' },
      ],
      phone: '01632 960 123',
      phoneHref: 'tel:+441632960123',
      address: '1 High Street, Anytown',
    },
  },
  {
    slug: 'trades',
    category: 'Trades & Home Services',
    businessType: 'Trades or home services',
    name: 'Local Plumbing Co.',
    url: 'localplumbing.co.uk',
    summary:
      'A bold, no-nonsense site for a local plumber, designed to get the phone ringing with a click-to-call button and a simple quote request.',
    features: ['Click-to-call on every page', 'Clear list of services and areas covered', 'Quick quote request form'],
    headline: 'Friendly plumbers, fast',
    sub: 'Boilers, leaks and bathrooms',
    cta: 'Get a quote',
    cards: ['Repairs', 'Boilers', 'Bathrooms'],
    icon: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.2L3.5 17.3a1.8 1.8 0 0 0 2.5 2.5l5.8-5.8a4 4 0 0 0 5.2-5.4l-2.6 2.6-2.3-.5-.5-2.3 2.6-2.6Z"/>',
    theme: {
      bg: '#ffffff',
      surface: '#eef2f7',
      ink: '#0f1b2d',
      muted: '#4a5668',
      accent: '#f5b301',
      accentInk: '#0f1b2d',
      picFrom: '#2b4c76',
      picTo: '#0f1b2d',
      font: 'sans',
    },
    page: {
      intro: 'Reliable local plumbers for repairs, boiler servicing and new bathrooms. Upfront quotes, tidy work and no call-out surprises.',
      about:
        'Local Plumbing Co. looks after homes across the area, from dripping taps to full bathroom refits. We turn up when we say we will, explain the job in plain English and leave the place as we found it.',
      highlights: [
        { title: 'Upfront quotes', text: 'You know the price before any work starts.' },
        { title: 'Tidy and reliable', text: 'We arrive on time and clean up after ourselves.' },
        { title: 'Fully insured', text: 'Peace of mind on every job, big or small.' },
      ],
      offerTitle: 'Our services',
      offerIntro: 'Whatever the job, we will talk you through the options and give you a clear quote.',
      offer: [
        { name: 'Leaks & repairs', detail: 'Taps, pipes, toilets and radiators fixed fast.' },
        { name: 'Boiler servicing', detail: 'Annual servicing to keep things safe and efficient.' },
        { name: 'Boiler installation', detail: 'Advice on the right boiler for your home.' },
        { name: 'Bathroom fitting', detail: 'From a new suite to a complete refit.' },
        { name: 'Radiators', detail: 'New radiators, valves and power flushing.' },
        { name: 'Outside taps', detail: 'Handy for gardens, cars and bikes.' },
      ],
      hours: [
        { days: 'Monday – Friday', time: '8:00 am – 6:00 pm' },
        { days: 'Saturday', time: '9:00 am – 1:00 pm' },
        { days: 'Sunday', time: 'Closed' },
      ],
      phone: '01632 960 456',
      phoneHref: 'tel:+441632960456',
      address: 'Covering Anytown and nearby villages',
      form: true,
    },
  },
  {
    slug: 'salon',
    category: 'Hair, Beauty & Wellbeing',
    businessType: 'Hair, beauty or wellbeing',
    name: 'Studio Salon',
    url: 'studiosalon.co.uk',
    summary:
      'A calm, elegant site for a hair and beauty salon that shows off treatments and prices and makes booking an appointment feel effortless.',
    features: ['Treatments and prices in one place', 'Prominent "Book now" button', 'Soft, elegant visual style'],
    headline: 'Hair & beauty, done beautifully',
    sub: 'Book your appointment online',
    cta: 'Book now',
    cards: ['Cuts', 'Colour', 'Treatments'],
    icon: '<circle cx="6" cy="6" r="3"/><circle cx="6" cy="18" r="3"/><path d="M20 4 8.1 15.9M14.5 14.5 20 20M8.1 8.1 12 12"/>',
    theme: {
      bg: '#f6f1ee',
      surface: '#fffdfb',
      ink: '#2e2a27',
      muted: '#6a625c',
      accent: '#56634f',
      accentInk: '#ffffff',
      picFrom: '#cdb8aa',
      picTo: '#7f6a5d',
      font: 'serif',
    },
    page: {
      intro: 'A calm, friendly salon for cuts, colour and treatments. Take an hour for yourself and leave feeling your best.',
      about:
        'Studio Salon is a small, welcoming space with a team that takes the time to listen. Whether it is a quick trim or a complete change, we will help you find a look you love.',
      highlights: [
        { title: 'Free consultations', text: 'Talk through ideas before you commit.' },
        { title: 'Quality products', text: 'Gentle, professional products for every hair type.' },
        { title: 'Easy booking', text: 'Choose a time that suits you, day or evening.' },
      ],
      offerTitle: 'Treatments',
      offerIntro: 'A selection of our most popular treatments. Prices vary with hair length.',
      offer: [
        { name: 'Cut & finish', detail: 'Consultation, wash, cut and blow-dry', price: 'from £45' },
        { name: 'Blow-dry', detail: 'Smooth, bouncy or curled', price: 'from £28' },
        { name: 'Full colour', detail: 'Rich, all-over colour', price: 'from £70' },
        { name: 'Highlights', detail: 'Half or full head', price: 'from £85' },
        { name: 'Gloss treatment', detail: 'Shine and softness boost', price: 'from £25' },
        { name: 'Brows & lashes', detail: 'Shape, tint and lift', price: 'from £18' },
      ],
      hours: [
        { days: 'Tuesday – Friday', time: '9:00 am – 7:00 pm' },
        { days: 'Saturday', time: '9:00 am – 5:00 pm' },
        { days: 'Sunday & Monday', time: 'Closed' },
      ],
      phone: '01632 960 789',
      phoneHref: 'tel:+441632960789',
      address: '2 Market Square, Anytown',
    },
  },
];

export const demoBySlug = (slug: DemoKind) => DEMOS.find((d) => d.slug === slug)!;

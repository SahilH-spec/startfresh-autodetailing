// Single source of truth for business details, prices and policies.
// Change a price here and it updates on every page (and in the schema markup).

export const biz = {
  name: 'Start Fresh Auto Detailing',
  url: 'https://startfreshauto.com',
  phone: '(903) 776-4682',
  phoneE164: '+19037764682',
  email: 'info@startfreshauto.com',
  city: 'Garland',
  region: 'TX',
  bookUrl: '/book/', // our own booking page (talks to the CRM at os.startfreshauto.com)
  giftCardUrl: 'https://app.squareup.com/gift/MLZTAQD8Y9HGQ/order/',
  hours: 'Saturday and Sunday, 8 am to 6 pm',
  hoursShort: 'Sat & Sun, 8 am–6 pm',
  visitMinimum: 100,
  // Drop-off at our garage in Garland. The address is never published: it's texted when the booking is confirmed.
  dropOffWindow: 'Saturday and Sunday, 8 am to 6 pm',
  dropOffShort: 'Sat & Sun, 8 am–6 pm',
  dropOffWhere: 'our garage in Garland',
  // Tracking IDs carried over from the previous site
  gtmId: 'GTM-KSDKJ56F',
  adsId: 'AW-18594382150',
  adsBookLabel: 'AW-18594382150/Ne-BCPCP7b4dEMaCv6JF',
  adsCallLabel: 'AW-18594382150/BNhWCO2P7b4dEMaCv6JF',
  metaPixelId: '1856379415681589',
} as const;

export const smsHref = `sms:${biz.phoneE164}`;
export const telHref = `tel:${biz.phoneE164}`;

export const sizes = ['Sedan / Coupe', 'Mid SUV / Crossover', 'Large SUV / Truck', 'Minivan / 3-Row XL'] as const;
export const sizesShort = ['Sedan', 'Mid SUV', 'Large SUV / Truck', 'Minivan / 3-Row'] as const;

export type Pkg = {
  id: 'full' | 'interior' | 'exterior';
  name: string;
  slug: string;
  tagline: string;
  prices: [number, number, number, number];
  time: string;
  bestFor: string;
  includes: string[];
};

const interiorIncludes = [
  'Floor mats removed, cleaned and dried',
  'Full vacuum: seats, carpets, under seats, between seats and trunk',
  'Vents, seams and tight spots blown out with compressed air',
  'Dashboard, console, door panels, steering wheel and cup holders steam and wipe cleaned',
  'Seats and carpets spot cleaned',
  'Door jambs wiped down',
  'Interior glass and mirrors cleaned streak-free',
  'Final inspection with you before payment',
];

const exteriorIncludes = [
  'Wheels, tires and wheel wells cleaned',
  'Hand wash using a water-saving rinseless or foam method',
  'Iron and clay decontamination to remove bonded grime, so the paint feels smooth',
  'Hand dry with clean microfiber towels',
  'Spray sealant for shine and about 2–3 months of protection',
  'Exterior glass and mirrors cleaned',
  'Tire dressing',
];

export const packages: Pkg[] = [
  {
    id: 'full',
    name: 'Full Detail',
    slug: '/full-detail/',
    tagline: 'Inside and out, with clay and sealant',
    prices: [229, 269, 309, 349],
    time: '3.5–4 hr',
    bestFor:
      "A car that hasn't been detailed in a few months, getting ready to sell, or the starting point for a monthly plan.",
    includes: ['Everything in the Interior Detail', 'Everything in the Exterior + Clay + Sealant'],
  },
  {
    id: 'interior',
    name: 'Interior Detail',
    slug: '/interior-detailing/',
    tagline: 'A deep clean of the inside',
    prices: [149, 179, 199, 239],
    time: '2–2.5 hr',
    bestFor: 'Crumbs, dust, spills and everyday grime in the cabin, kid seats, work commutes and road trips.',
    includes: interiorIncludes,
  },
  {
    id: 'exterior',
    name: 'Exterior + Clay + Sealant',
    slug: '/exterior-detailing/',
    tagline: 'Smooth, glossy, protected paint',
    prices: [129, 149, 169, 189],
    time: '1.5–2 hr',
    bestFor: 'Paint that feels rough, looks dull, or needs fresh protection from Texas sun, pollen and road grime.',
    includes: exteriorIncludes,
  },
];

export const pkg = (id: Pkg['id']) => packages.find((p) => p.id === id)!;
export { interiorIncludes, exteriorIncludes };

// Full Detail savings vs booking Interior + Exterior separately, per size
export const fullSavings = pkg('full').prices.map(
  (p, i) => pkg('interior').prices[i] + pkg('exterior').prices[i] - p,
);
export const savingsRange = `$${Math.min(...fullSavings)}–$${Math.max(...fullSavings)}`;

export const plans = {
  rows: [
    { size: sizes[0], one: 95, two: 170 },
    { size: sizes[1], one: 115, two: 205 },
    { size: sizes[2], one: 135, two: 240 },
    { size: sizes[3], one: 150, two: 270 },
  ],
  visitTime: '60–90 minutes',
  visitIncludes: [
    'Water-saving rinseless exterior wash and dry',
    'Wheels and tires cleaned',
    'Spray sealant topper to keep protection strong',
    'Interior vacuum and floor mats',
    'Interior wipe-down of high-touch surfaces',
    'Interior and exterior glass',
  ],
  howItWorks: [
    'Start with a Full Detail. The plan keeps a clean car clean, so your first visit is a Full Detail at the regular price.',
    'Join the same day and save 10% on your first month.',
    'Billed automatically on the 1st of each month. Your next visit is always on the calendar.',
    '3-month minimum, then month to month. Cancel anytime before your next billing date.',
    'Outside our 30-minute area: +$20/month on 1x plans, +$40/month on 2x plans.',
    'Plan members get first pick of weekend slots.',
    "Skipped visits aren't refunded. If it's been more than 5 weeks since your last visit, a $40 catch-up fee covers the extra work.",
    'Upgrade any visit to a clay and sealant refresh for +$50.',
  ],
};

export const addOns = [
  { name: 'Pet hair removal', price: '+$40 light / $60 moderate / $80 heavy', covers: 'Embedded hair pulled from carpets, seats and cargo areas' },
  { name: 'Heavy soil, sand or mud', price: '+$30 to $60', covers: 'Extra time for caked dirt, beach sand or job-site mud' },
  { name: 'Headlight restoration (pair)', price: '+$60', covers: 'Yellowed, cloudy lenses sanded, polished and sealed' },
  { name: 'Engine bay wipe-down', price: '+$40', covers: 'Dust and grime wiped from plastics and covers (no pressure wash)' },
  { name: 'Glass water-spot removal', price: '+$30', covers: 'Hard-water spots removed from windows' },
  { name: 'Exterior trim restore', price: '+$30', covers: 'Faded black plastic trim brought back to a dark finish' },
  { name: 'Clay + sealant upgrade on a plan visit', price: '+$50', covers: 'Full decontamination and fresh sealant during a maintenance visit' },
];

export const offers = [
  { name: 'Founding customer', save: '$25 off your first Full Detail', details: 'Book by Dec 31, 2026. One per customer.' },
  { name: 'Join a monthly plan the same day', save: '10% off your first month', details: 'Sign up on the day of your Full Detail.' },
  { name: 'Additional vehicles, same address, same day', save: '10% off each additional vehicle', details: 'Any package; the lower-priced vehicles get the discount.' },
  { name: 'Refer a friend', save: 'Give $25, get $25', details: 'Your friend gets $25 off their first detail; you get $25 off your next one after their job is done.' },
  { name: 'Gift a Detail', save: 'Digital gift cards: $100, $229 or $269', details: 'Sent by text or email. No expiration date, not redeemable for cash.' },
];

export const areas = {
  core: ['Garland', 'Richardson', 'Plano', 'Rowlett', 'Sachse', 'Wylie'],
  partial: ['Mesquite', 'East Dallas'],
  schema: ['Garland, TX', 'Richardson, TX', 'Plano, TX', 'Rowlett, TX', 'Sachse, TX', 'Wylie, TX', 'Mesquite, TX', 'Dallas, TX'],
};

export const dropOff = {
  steps: [
    { h: 'Book and choose drop-off', p: 'Pick drop-off when you book online, or tell us by text. Same packages, same prices.' },
    { h: 'We confirm and text the address', p: 'We confirm your booking by text and send the drop-off address and time.' },
    { h: 'Drop off your car and keys', p: 'Drop-off is on Saturdays and Sundays, 8 am to 6 pm. We walk around the car with you and photograph it, then you’re free to go.' },
    { h: 'Pick up, check it, then pay', p: 'We text you when it’s ready. You walk through the finished car with us before your saved card is charged (unless you pay in cash).' },
  ],
  why: [
    'No driveway needed: great for apartments, condos and HOAs that don’t allow car care',
    'Done in a garage, out of the sun and wind',
    'Same prices and the same packages as mobile',
    'No travel fee, wherever you’re coming from',
  ],
};

export const onSiteNeeds = [
  "A driveway, garage or private parking spot we're allowed to use (we never work on a street or sidewalk)",
  'HOA or apartment approval, if your community requires it',
  'An outdoor water tap and a power outlet we can use, within reach of the vehicle (required for mobile appointments; drop-off needs neither)',
  'Valuables removed from the vehicle before we arrive',
];

export const policies = [
  { name: 'Payment', text: 'Due on completion. We charge the card you saved at booking, unless you pay in cash.' },
  { name: 'Cancellations', text: 'Free with 24+ hours’ notice. Less than 24 hours, or a no-show, a $40 fee may be charged to the saved card.' },
  { name: 'Weather', text: 'Rain or freezing temperatures mean a free reschedule, our call or yours.' },
  { name: 'Vehicle condition', text: "Prices assume the condition in your photos. If it's very different, we quote the difference before continuing, and you can decline." },
  { name: 'Existing damage', text: "We photograph the vehicle before starting. We're not responsible for scratches, chips, loose trim, failing paint or worn interiors that were already there." },
  { name: 'Limits of cleaning', text: "Some stains, odors and scratches can't be fully removed. We'll tell you before we start." },
  { name: 'Personal items', text: 'Please remove valuables. Anything we find is bagged and left in the vehicle.' },
  { name: 'Damage claims', text: 'Report within 24 hours with photos. Claims go through our insurance.' },
  { name: 'Right to refuse', text: 'We may stop or decline a job for safety, biohazards or abusive behavior.' },
  { name: 'Photos', text: 'We may share before/after photos (no plates or faces) unless you opt out.' },
  { name: 'Texts', text: "You'll get booking texts from us. Reply STOP to opt out." },
];

export type Faq = { q: string; a: string };

export const faqs: Record<string, Faq> = {
  often: { q: 'How often should I get a detail?', a: 'A Full Detail every 3–4 months keeps most cars in good shape. A monthly plan keeps it close to just-detailed all the time and costs less than repeat Full Details.' },
  water: { q: 'Do you need my water or power?', a: 'For mobile appointments, yes: we need an outdoor water tap and a power outlet we can use near the vehicle. No tap or outlet? Drop the car off at our Garland garage instead, where we use our own.' },
  home: { q: 'Do I need to be home?', a: 'For mobile appointments, only at the start and the end, so we can walk around the car with you and you can check it before paying. The vehicle needs to be unlocked or keys available. Prefer not to be home at all? Drop the car off at our Garland garage instead.' },
  stains: { q: 'Can you get every stain and smell out?', a: "We remove most everyday stains and odors as part of the Interior Detail. Some set-in stains or smoke odors can't be fully removed, and we'll tell you before we start." },
  ceramic: { q: 'Is the sealant the same as a ceramic coating?', a: "No. Our spray sealant adds shine and about 2–3 months of protection. We don't offer ceramic coatings or paint correction yet." },
  rain: { q: 'What if it rains after my detail?', a: 'The sealant helps water bead off and keeps dirt from sticking. If it rains on the day of your appointment, we reschedule for free.' },
  happy: { q: "What if I'm not happy?", a: "Tell us within 48 hours and we'll come back and fix it at no charge." },
  book: { q: 'How do I book?', a: 'Book online in about a minute, or text us your ZIP, vehicle and 2–3 photos. Tell us whether you want mobile or drop-off at our Garland garage. We reply within minutes during the day.' },
  deposit: { q: 'Do I pay anything up front?', a: "No deposit. We save your card when you book and charge it only after you've walked through the finished car, unless you'd rather pay in cash." },
  cancel: { q: "What's your cancellation policy?", a: 'Free with 24+ hours’ notice. Less than 24 hours, or a no-show, a $40 fee may be charged to the saved card. Weather reschedules are always free.' },
  minimum: { q: 'Is there a minimum?', a: 'Yes, $100 for any single visit. Every package we offer is above that, so it only matters if you add a small extra on its own.' },
  where: { q: 'Where do you work?', a: "Two options. Mobile: in your driveway, garage or a private parking spot you're allowed to use, within about 30 minutes of Garland (never on a street or sidewalk). Drop-off: at our garage in Garland, between 8 am and 6 pm." },
  hours: { q: 'When are you available?', a: 'Mobile and drop-off appointments are on Saturdays and Sundays, 8 am to 6 pm. Open slots show on the booking page.' },
  dropOff: { q: 'Can I drop my car off instead?', a: 'Yes. You can drop off at our garage in Garland on Saturdays and Sundays, 8 am to 6 pm. Same packages, same prices, no travel fee. Once you book, we confirm by text and send the drop-off address, then text again when the car is ready.' },
  garage: { q: 'Where is your garage?', a: 'In Garland. We send the drop-off address by text when we confirm your booking.' },
  plan: { q: 'Why do plans start with a Full Detail?', a: 'The plan visit is a lighter clean designed to keep a clean car clean. Starting with a Full Detail resets the car so every plan visit takes 60–90 minutes instead of three hours.' },
  twoCars: { q: 'Can I book more than one car?', a: 'Yes, up to 3 vehicles per booking. Each additional vehicle at the same address on the same day is 10% off, and the lower-priced vehicles get the discount.' },
  petHair: { q: 'How much is pet hair removal?', a: 'It goes on top of the package: +$40 light, $60 moderate or $80 heavy. Send a photo and we will confirm which before your appointment.' },
};

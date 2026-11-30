// Booking setup for the booking page (/book/).
// Services, prices, durations, add-ons and rules (originally carried over from the old Square booking setup, which is retired).
// Plan: the CRM (Cloudflare D1 + Google Calendar sync) becomes the source of truth for these and for
// open times; Square is used only to save the card on file and take payment. Until the CRM API exists,
// the page uses the values and rules in this file.

export const bookingRules = {
  timezone: 'America/Chicago',
  // Business hours (Sat & Sun 8 am – 6 pm), same on the website, Google and social. 0 = Sunday, 6 = Saturday.
  days: [0, 6],
  openMin: 8 * 60,
  closeMin: 18 * 60,
  stepMin: 30, // start times every 30 minutes
  minLeadHours: 12, // book at least 12 hours ahead
  maxLeadDays: 60, // and at most 60 days ahead
  maxVehicles: 3, // vehicles per booking
  secondVehicleDiscount: 0.1,
  cancelFee: 40,
  visitMinimum: 100,
  // CRM public API (startfresh-CRM, docs/WEBSITE_BOOKING.md). Set to '' to run the page offline:
  // times then come from the rules above and the Book button saves nothing.
  apiBase: 'https://os.startfreshauto.com/api/public',
  maxPhotos: 5,
  maxPhotoMB: 10,
} as const;

// Promotion applied automatically at checkout. Update or set to null when it ends.
// Applies to one Full Detail per booking while today (Central time) is on or before `endsOn`.
export const promo: { label: string; amount: number; service: 'full'; endsOn: string } | null = {
  label: 'Founding customer: $25 off',
  amount: 25,
  service: 'full',
  endsOn: '2026-12-31',
};

// Cloudflare Turnstile spam check (widget "Booking page", hostname startfreshauto.com). Site key is public.
export const turnstileSiteKey = '0x4AAAAAAGYzaG_vOxCOBx4Q';

// Square Web Payments SDK: tokenizes the card in the browser; the CRM saves it on file. Same Square app
// as the CRM ("Start Fresh CRM"). For launch, switch env to 'production' and use the Production
// Application ID; the location is Start Fresh Auto, Garland. Leave appId '' to hide the card form.
// Must match the CRM's SQUARE_ENV: a card token from one environment can't be saved in the other.
// Sandbox values for testing: env 'sandbox', appId 'sandbox-sq0idb-EpXnD-5LwpK4PagigYB3Vg', locationId ''.
export const square = {
  env: 'production' as 'sandbox' | 'production',
  appId: 'sq0idp-4YAI4G6-SupjH_o1AGLVOg',
  locationId: 'LPJ7BN58FR9GA', // Start Fresh Auto, Garland
};

// Consent wording (chat's L4 copy, CRM seed/app.json). The page shows these exact words and sends them
// with the booking, so the CRM stores what the customer actually saw. Bump the version when wording changes.
export const consentVersion = 'website-booking-2026-11-30-r2';
export const consentText = {
  texts: 'By booking, you agree to receive texts from Start Fresh Auto Detailing about this booking (estimate, confirmation, reminders, arrival updates and invoice). Message frequency varies. Msg & data rates may apply. Reply STOP to opt out, HELP for help. Consent isn\'t a condition of purchase.',
  marketing: "Send me occasional review requests, offers and service reminders from Start Fresh Auto Detailing by text and email. Message frequency varies. Msg & data rates may apply. Reply STOP to opt out. Consent isn't required to book.",
  terms: 'I agree to the booking policy, the Terms & Conditions (startfreshauto.com/terms) and the Privacy Policy (startfreshauto.com/privacy).',
};

export const howHeardOptions = ['Google', 'Facebook', 'Instagram', 'Nextdoor', 'Friend or family', 'Saw our vehicle', 'Flyer or card', 'Other'];

// Card-on-file authorization, linked from the booking page's checkbox.
export const cardAuthUrl = '/card-authorization/';
export const cardAuthText =
  'I authorize Start Fresh Auto Detailing to save my card on file with Square and to charge it for the final price of this service after I have approved it, any add-ons or changes I approve, and the $40 late-cancellation or no-show fee that may apply under the booking policy. I understand the saved card is charged unless I pay in cash.';

export type SizeId = 'sedan' | 'mid' | 'large' | 'xl';
export const bookingSizes: { id: SizeId; name: string; eg: string }[] = [
  { id: 'sedan', name: 'Sedan / Coupe', eg: 'Civic, Camry, Model 3, Mustang' },
  { id: 'mid', name: 'Mid SUV / Crossover', eg: 'CR-V, RAV4, Model Y, X3' },
  { id: 'large', name: 'Large SUV / Truck', eg: 'Tahoe, F-150, Ram, 4Runner' },
  { id: 'xl', name: 'Minivan / 3-Row XL', eg: 'Odyssey, Sienna, Suburban, Expedition' },
];

type Variation = { price: number; minutes: number };
export type Service = {
  id: 'full' | 'interior' | 'exterior' | 'maintenance';
  name: string;
  tagline: string;
  includes: string[];
  flag?: string;
  note?: string;
  petHair: boolean; // pet hair removal offered
  addOns: 'standard' | 'maintenance'; // which add-on list applies
  variations: Record<SizeId, Variation>;
};

export const services: Service[] = [
  {
    id: 'full',
    name: 'Full Detail',
    tagline: 'A complete inside-and-out reset',
    flag: 'Most popular',
    note: 'Founding offer: $25 off your first Full Detail, applied automatically through Dec 31.',
    includes: [
      'Everything in the Interior Detail',
      'Everything in the Exterior + Clay + Sealant',
      'Spray sealant: about 2–3 months of protection',
    ],
    petHair: true,
    addOns: 'standard',
    variations: {
      sedan: { price: 229, minutes: 210 },
      mid: { price: 269, minutes: 240 },
      large: { price: 309, minutes: 270 },
      xl: { price: 349, minutes: 300 },
    },
  },
  {
    id: 'interior',
    name: 'Interior Detail',
    tagline: 'A deep clean of everything inside',
    includes: [
      'Full vacuum: seats, carpets, mats and trunk',
      'Steam clean dash, console, door panels and vents',
      'Seat and carpet spot treatment, streak-free glass',
    ],
    petHair: true,
    addOns: 'standard',
    variations: {
      sedan: { price: 149, minutes: 120 },
      mid: { price: 179, minutes: 150 },
      large: { price: 199, minutes: 150 },
      xl: { price: 239, minutes: 180 },
    },
  },
  {
    id: 'exterior',
    name: 'Exterior + Clay + Sealant',
    tagline: 'Smooth, glossy, protected paint',
    includes: [
      'Wheels, tires and wheel wells, hand wash',
      'Iron and clay decontamination for glass-smooth paint',
      'Spray sealant, exterior glass, tire dressing',
    ],
    petHair: false,
    addOns: 'standard',
    variations: {
      sedan: { price: 129, minutes: 90 },
      mid: { price: 149, minutes: 120 },
      large: { price: 169, minutes: 120 },
      xl: { price: 189, minutes: 150 },
    },
  },
  {
    id: 'maintenance',
    name: 'Monthly Maintenance Visit',
    tagline: 'Keep a clean car clean, every month',
    note: 'Plan members only: a Full Detail comes first. Price is per visit on the 1x/month plan.',
    includes: [
      'Rinseless wash, wheels and sealant top-up',
      'Vacuum, mats and interior wipe-down',
      'Interior and exterior glass',
    ],
    petHair: true,
    addOns: 'maintenance',
    variations: {
      sedan: { price: 95, minutes: 60 },
      mid: { price: 115, minutes: 75 },
      large: { price: 135, minutes: 90 },
      xl: { price: 150, minutes: 90 },
    },
  },
];

// Pet hair removal (pick one)
export const petHairOptions = [
  { name: 'No pet hair', price: 0 },
  { name: 'Light', price: 40, hint: 'A few strands, one seat' },
  { name: 'Moderate', price: 60, hint: 'Visible on seats and carpet' },
  { name: 'Heavy', price: 80, hint: 'Woven into carpet and cargo area' },
];

// Add-ons (pick any)
export const addOnOptions = [
  { name: 'Heavy soil, sand or mud', price: 30, from: true, hint: 'Caked dirt, beach sand, job-site mud' },
  { name: 'Headlight restoration (pair)', price: 60, hint: 'Yellowed, cloudy lenses made clear' },
  { name: 'Engine bay wipe-down', price: 40, hint: 'Plastics and covers, no pressure wash' },
  { name: 'Glass water-spot removal', price: 30, hint: 'Hard-water spots off the windows' },
  { name: 'Exterior trim restore', price: 30, hint: 'Faded black trim back to dark' },
];

// Maintenance visit upgrade
export const maintenanceAddOns = [
  { name: 'Clay + sealant upgrade', price: 50, hint: 'Full decontamination and fresh sealant' },
];

// Booking policy shown before booking, split into its sections.
export const bookingPolicy: [string, string][] = [
  ['Booking', "Your card is saved securely to hold your time. Nothing is charged until the job is done. We confirm your final price by text from your photos, or on site before we start if there are no photos, and you'll sign a short service agreement and vehicle inspection form (through Jotform) before we begin."],
  ['Cancellations', "Free with 24+ hours' notice. Within 24 hours or a no-show, a $40 fee may be charged to your card on file."],
  ['Weather', 'Rain, freezing temps or unsafe weather means a free reschedule.'],
  ['Pricing', 'Prices are starting prices by vehicle size. Add-ons, condition charges and travel fees (none within about 30 minutes of Garland; farther out we quote it on your estimate) are confirmed with you before we start. $100 minimum per visit. 10% off each additional vehicle at the same address, same day.'],
  ['Payment', 'By booking, you authorize us to charge your saved card for the final price and any changes you approve, unless you pay in cash. A late-cancellation or no-show fee may also be charged to it.'],
  ['Site', "A driveway, garage or private lot we're allowed to use, plus HOA or property permission if required. Mobile jobs need an outdoor water tap and a power outlet we can use near the vehicle; if you don't have both, choose drop-off. We never work on a street or sidewalk."],
  ['Your vehicle', "Please remove valuables. We inspect and photograph the vehicle before starting and aren't responsible for pre-existing damage or conditions. Some stains, odors and scratches can't be fully removed; we'll tell you first."],
  ['Our promise', "Missed something? Tell us within 48 hours and we'll fix it free. Report any damage within 24 hours with photos. We may stop a job for safety, biohazards or abuse."],
  ['Photos', 'We may use before/after photos (no plates or faces) unless you opt out.'],
  ['Privacy & texts', "We use your info only to schedule, perform and follow up on your service, and we never sell it. We text you about your booking (confirmation, reminders, arrival and invoice). Message frequency varies; message and data rates may apply. Reply STOP to opt out at any time. Offers and review requests are sent only if you tick the optional box."],
];

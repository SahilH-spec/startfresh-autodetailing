// Booking setup for the custom booking page (DRAFT: /book-draft/).
// Mirrors the Square Appointments catalog and settings exactly, including Square IDs,
// so the page can later send real bookings to Square through a small server function.
// If you change a service, price or add-on in Square, change it here too.

export const bookingRules = {
  timezone: 'America/Chicago',
  // Square business hours (Sat & Sun 8 am – 6 pm). 0 = Sunday, 6 = Saturday.
  days: [0, 6],
  openMin: 8 * 60,
  closeMin: 18 * 60,
  stepMin: 30, // Square "alignment_time": HALF_HOURLY
  minLeadHours: 12, // Square "min_booking_lead_time": 12 hours
  maxLeadDays: 60, // Square "max_booking_lead_time": 60 days
  maxVehicles: 3, // Square limit: 3 appointments per day
  secondVehicleDiscount: 0.1,
  cancelFee: 40,
  visitMinimum: 100,
  squareLocationId: 'LPJ7BN58FR9GA',
  squareTeamMemberId: 'TMO-cVJJzGhwVahv',
} as const;

export type SizeId = 'sedan' | 'mid' | 'large' | 'xl';
export const bookingSizes: { id: SizeId; name: string; eg: string }[] = [
  { id: 'sedan', name: 'Sedan / Coupe', eg: 'Civic, Camry, Model 3, Mustang' },
  { id: 'mid', name: 'Mid SUV / Crossover', eg: 'CR-V, RAV4, Model Y, X3' },
  { id: 'large', name: 'Large SUV / Truck', eg: 'Tahoe, F-150, Ram, 4Runner' },
  { id: 'xl', name: 'Minivan / 3-Row XL', eg: 'Odyssey, Sienna, Suburban, Expedition' },
];

type Variation = { squareId: string; price: number; minutes: number };
export type Service = {
  id: 'full' | 'interior' | 'exterior' | 'maintenance';
  squareItemId: string;
  name: string;
  tagline: string;
  includes: string[];
  flag?: string;
  note?: string;
  petHair: boolean; // Square "Pet Hair Removal" list attached
  addOns: 'standard' | 'maintenance'; // which Square add-on list is attached
  variations: Record<SizeId, Variation>;
};

export const services: Service[] = [
  {
    id: 'full',
    squareItemId: '5PD6D3E33UUUWP4A724ITGM6',
    name: 'Full Detail',
    tagline: 'A complete inside-and-out reset',
    flag: 'Most popular',
    note: 'Founding offer: $25 off your first Full Detail through Dec 31.',
    includes: [
      'Everything in the Interior Detail',
      'Everything in the Exterior + Clay + Sealant',
      'Spray sealant: about 2–3 months of protection',
    ],
    petHair: true,
    addOns: 'standard',
    variations: {
      sedan: { squareId: 'QXN254A6MPOFU67Y6LTUPFBQ', price: 229, minutes: 210 },
      mid: { squareId: 'J3FBPWOSVYWQI6CYPAOZERJZ', price: 269, minutes: 240 },
      large: { squareId: '5632OFCKWATZOF5SNWXCQRZN', price: 309, minutes: 270 },
      xl: { squareId: 'OZGEKVQ3OT3D7PC47UDAO7KN', price: 349, minutes: 300 },
    },
  },
  {
    id: 'interior',
    squareItemId: 'OUNUWH5O62RKJLL2FQQ4LPDJ',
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
      sedan: { squareId: 'HX2KJX6ZNHGLPYP5TGGS6DP4', price: 149, minutes: 120 },
      mid: { squareId: 'SWSNJN77TLK6QQ3OEJAJDFAH', price: 179, minutes: 150 },
      large: { squareId: 'YB2BQYGP6O6LEUGXX7JLNEK4', price: 199, minutes: 150 },
      xl: { squareId: '4PMBW2DUXAR72PTYIOY4UGY4', price: 239, minutes: 180 },
    },
  },
  {
    id: 'exterior',
    squareItemId: 'QAY4BCWRHVGCHQ37BNDUGV7M',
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
      sedan: { squareId: 'QX46WLDPTWM6YD73VH57DF6K', price: 129, minutes: 90 },
      mid: { squareId: 'B4FSILUXLUFDLF3L7LDPGDMW', price: 149, minutes: 120 },
      large: { squareId: 'JSKHST2XHS7DY22OD5NAGCQL', price: 169, minutes: 120 },
      xl: { squareId: 'AVAJAHQLKBHJCOUNAUZXERMG', price: 189, minutes: 150 },
    },
  },
  {
    id: 'maintenance',
    squareItemId: 'SRTFEOBG7QLLQDUJNECFX3WH',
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
      sedan: { squareId: 'MY7VHL4JMAPJG33FG62OFSFZ', price: 95, minutes: 60 },
      mid: { squareId: 'CKSCEYNJZPLMCE3UJNI5C6BQ', price: 115, minutes: 75 },
      large: { squareId: 'HTLHATQJRBUIEJPJQRP5AHNF', price: 135, minutes: 90 },
      xl: { squareId: '6NIGCEQ2ORXBKDEJEQMVFQA5', price: 150, minutes: 90 },
    },
  },
];

// Square modifier list "Pet Hair Removal" (pick one)
export const petHairOptions = [
  { squareId: '', name: 'No pet hair', price: 0 },
  { squareId: 'LZL4QLST46WI4LHI6RGQNLMQ', name: 'Light', price: 40, hint: 'A few strands, one seat' },
  { squareId: '4ZPPQQ5MYKAIGZXW3HHWSN7V', name: 'Moderate', price: 60, hint: 'Visible on seats and carpet' },
  { squareId: 'PVQMSG2GB6NUWLCHXFLBPHDZ', name: 'Heavy', price: 80, hint: 'Woven into carpet and cargo area' },
];

// Square modifier list "Add-Ons" (pick any)
export const addOnOptions = [
  { squareId: 'GUAKQMQLRGF4KKKJSN64SQC4', name: 'Heavy soil, sand or mud', price: 30, from: true, hint: 'Caked dirt, beach sand, job-site mud' },
  { squareId: '4QTQ7OP2RCOC47CP2A5OPEMO', name: 'Headlight restoration (pair)', price: 60, hint: 'Yellowed, cloudy lenses made clear' },
  { squareId: 'D5HNNQL3Q5INSGO6BLFKZGAW', name: 'Engine bay wipe-down', price: 40, hint: 'Plastics and covers, no pressure wash' },
  { squareId: 'CWIR3XT5LQ7VFH63GVFKFTB2', name: 'Glass water-spot removal', price: 30, hint: 'Hard-water spots off the windows' },
  { squareId: 'SOCJPEQ47MU7XAVD3VNVFZPG', name: 'Exterior trim restore', price: 30, hint: 'Faded black trim back to dark' },
];

// Square modifier list "Maintenance Visit Upgrade"
export const maintenanceAddOns = [
  { squareId: 'AIUUTBS6HHEYC2SMVWAWKXGF', name: 'Clay + sealant upgrade', price: 50, hint: 'Full decontamination and fresh sealant' },
];

// Square "cancellation policy" text shown before booking, split into its sections.
export const bookingPolicy: [string, string][] = [
  ['Booking', "Your card is saved to hold your time. Nothing is charged until the job is done. We text you to confirm your final price before your appointment, and you'll sign a short service agreement on site before we start."],
  ['Cancellations', "Free with 24+ hours' notice. Within 24 hours or a no-show, a $40 fee may be charged to your card on file."],
  ['Weather', 'Rain, freezing temps or unsafe weather means a free reschedule.'],
  ['Pricing', 'Prices are starting prices by vehicle size. Add-ons, condition charges and travel fees (free within about 30 minutes of Garland, $20 for 30–45 minutes, $40 for 45–60 minutes) are confirmed before we start. $100 minimum per visit. 10% off a second vehicle at the same address, same day.'],
  ['Payment', 'By booking, you authorize us to charge your saved card for the final price, any changes you approve, and late-cancellation or no-show fees.'],
  ['Site', "A driveway, garage or private lot we're allowed to use, plus HOA or property permission if required. No hose or outlet needed unless we tell you. We never work on a street or sidewalk."],
  ['Your vehicle', "Please remove valuables. We inspect and photograph the vehicle before starting and aren't responsible for pre-existing damage or conditions. Some stains, odors and scratches can't be fully removed; we'll tell you first."],
  ['Our promise', "Missed something? Tell us within 48 hours and we'll fix it free. Report any damage within 24 hours with photos. We may stop a job for safety, biohazards or abuse."],
  ['Photos', 'We may use before/after photos (no plates or faces) unless you opt out.'],
  ['Privacy & texts', 'We use your info only to schedule, perform and follow up on your service, and we never sell it. Booking texts: reply STOP to opt out.'],
];

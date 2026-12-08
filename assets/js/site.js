/* ==========================================================================
   MKM TRADING COMPANY — SITE CONFIGURATION & PRODUCT CATALOGUE
   --------------------------------------------------------------------------
   >>> EDIT THE "SITE" OBJECT BELOW FIRST <<<
   The WhatsApp number, phone, e-mail and address on every page come from here.
   There is no shop / cart / checkout: all enquiries and orders happen on
   WhatsApp, exactly as MKM Trading Company wants it.
   ========================================================================== */

const SITE = {
  name: 'MKM Trading Company',
  tagline: 'Quality • Trust • Service',
  since: 2009,

  /* ---- WhatsApp ---------------------------------------------------------
     Digits only, with country code, no "+" and no spaces.
     Example: 8801712345678  (880 = Bangladesh, then drop the leading 0)
     !! Replace the placeholder below with the real business number !!       */
  whatsapp: '8801000000000',

  /* Shown in the top bar and on the contact page.                         */
  phoneDisplay: '+880 1XXX-XXXXXX',

  email: 'info@mkmtradingbd.com',
  address: 'Bashundhara R/A, Dhaka 1229, Bangladesh',
  hours: 'Saturday – Thursday · 9:00 AM – 7:00 PM',
  facebook: 'https://www.facebook.com/craneparts.bd/',
  mapQuery: 'Bashundhara R/A, Dhaka 1229, Bangladesh'
};

/* --------------------------------------------------------------------------
   CATEGORIES
   "slug" is used in products.html?cat=... links.
   -------------------------------------------------------------------------- */
const CATEGORIES = [
  {
    slug: 'overhead-cranes',
    name: 'Overhead Cranes',
    short: 'EOT & gantry cranes',
    desc: 'Single girder, double girder, gantry and jib cranes built for continuous industrial duty.',
    image: 'assets/img/cat-overhead-crane.jpg'
  },
  {
    slug: 'hoists',
    name: 'Electric & Manual Hoists',
    short: 'Wire rope & chain',
    desc: 'Wire rope hoists, chain hoists, chain blocks and lever hoists from 0.5 to 20 ton.',
    image: 'assets/img/cat-electric-hoist.jpg'
  },
  {
    slug: 'chain-blocks',
    name: 'Chain Blocks & Lever Hoists',
    short: 'Manual lifting',
    desc: 'Heavy duty chain blocks and lever hoists for workshops, sites and maintenance teams.',
    image: 'assets/img/cat-chain-block.jpg'
  },
  {
    slug: 'crane-parts',
    name: 'Crane Spare Parts',
    short: 'Genuine components',
    desc: 'Hooks, hook blocks, wheels, brakes, buffers, drums and bearings for all crane makes.',
    image: 'assets/img/cat-crane-parts.jpg'
  },
  {
    slug: 'busbar',
    name: 'Busbar & Electrification',
    short: 'Power to the crane',
    desc: 'Conductor busbar systems, current collectors and festoon cable trolley systems.',
    image: 'assets/img/cat-busbar.jpg'
  },
  {
    slug: 'motors-gearboxes',
    name: 'Motors & Gearboxes',
    short: 'Crane duty drives',
    desc: 'Crane duty motors, helical gear reducers and drive units for lifting and travel motion.',
    image: 'assets/img/cat-motor-gearbox.jpg'
  },
  {
    slug: 'controls-safety',
    name: 'Controls & Safety',
    short: 'Pendants & switches',
    desc: 'Pendant stations, radio remote controls, limit switches and overload protection.',
    image: 'assets/img/cat-controls.jpg'
  },
  {
    slug: 'lifting-gear',
    name: 'Lifting & Rigging Gear',
    short: 'Slings & shackles',
    desc: 'Wire rope slings, web slings, shackles, swivel hooks and lifting accessories.',
    image: 'assets/img/cat-lifting-gear.jpg'
  }
];

/* --------------------------------------------------------------------------
   PRODUCTS
   No prices are displayed anywhere on the website — every card sends the
   visitor to WhatsApp with the product name already written in the message.
   -------------------------------------------------------------------------- */
const PRODUCTS = [
  {
    id: 'single-girder-eot-crane',
    name: 'Single Girder EOT Crane',
    category: 'overhead-cranes',
    image: 'assets/img/cat-overhead-crane.jpg',
    badge: 'Popular',
    featured: true,
    blurb: 'Compact electric overhead travelling crane for workshops, warehouses and light production lines.',
    specs: ['Capacity 1–20 ton', 'Span up to 25 m', 'Class M5 / M6 duty', 'Wire rope hoist']
  },
  {
    id: 'double-girder-eot-crane',
    name: 'Double Girder EOT Crane',
    category: 'overhead-cranes',
    image: 'assets/img/cat-overhead-crane.jpg',
    badge: 'Heavy duty',
    featured: false,
    blurb: 'High capacity double girder crane for steel, cement and heavy fabrication bays.',
    specs: ['Capacity 5–50 ton', 'Span up to 30 m', 'Class M6 / M7 duty', 'Cabin or pendant control']
  },
  {
    id: 'gantry-crane',
    name: 'Gantry (Goliath) Crane',
    category: 'overhead-cranes',
    image: 'assets/img/cat-overhead-crane.jpg',
    badge: '',
    featured: false,
    blurb: 'Free-standing gantry crane for yards and open storage areas where no runway exists.',
    specs: ['Capacity 3–32 ton', 'Rail or tyre mounted', 'Outdoor rated', 'Custom span']
  },
  {
    id: 'jib-crane',
    name: 'Pillar & Wall Jib Crane',
    category: 'overhead-cranes',
    image: 'assets/img/cat-overhead-crane.jpg',
    badge: '',
    featured: false,
    blurb: 'Localised lifting at the workstation with 180°–360° slewing and smooth chain or rope hoist.',
    specs: ['Capacity 0.5–5 ton', '180° / 360° slew', 'Pillar or wall mounted', 'Indoor use']
  },
  {
    id: 'wire-rope-electric-hoist',
    name: 'Wire Rope Electric Hoist',
    category: 'hoists',
    image: 'assets/img/cat-electric-hoist.jpg',
    badge: 'In stock',
    featured: true,
    blurb: 'Reliable electric wire rope hoist for crane trolleys, monorails and fixed lifting points.',
    specs: ['Capacity 1–20 ton', 'Lift up to 30 m', '380–415 V / 3-phase', 'IP55 protection']
  },
  {
    id: 'chain-electric-hoist',
    name: 'Electric Chain Hoist',
    category: 'hoists',
    image: 'assets/img/cat-electric-hoist.jpg',
    badge: '',
    featured: false,
    blurb: 'Lightweight electric chain hoist for fast, precise lifting in workshops and assembly lines.',
    specs: ['Capacity 0.5–5 ton', 'Single or dual speed', 'Hook or trolley mount', 'Low headroom option']
  },
  {
    id: 'low-headroom-hoist',
    name: 'Low Headroom Hoist',
    category: 'hoists',
    image: 'assets/img/cat-electric-hoist.jpg',
    badge: '',
    featured: false,
    blurb: 'Maximum hook height where building clearance is limited — ideal for older factory sheds.',
    specs: ['Capacity 1–10 ton', 'Reduced headroom', 'Trolley mounted', 'Variable frequency option']
  },
  {
    id: 'chain-block',
    name: 'Manual Chain Block',
    category: 'chain-blocks',
    image: 'assets/img/cat-chain-block.jpg',
    badge: 'In stock',
    featured: true,
    blurb: 'Dependable manual chain block with forged hook and sealed bearings for daily site work.',
    specs: ['Capacity 1–20 ton', 'Lift 3–12 m', 'Grade 80 chain', 'Overload protection']
  },
  {
    id: 'lever-hoist',
    name: 'Lever Hoist / Puller',
    category: 'chain-blocks',
    image: 'assets/img/cat-chain-block.jpg',
    badge: '',
    featured: false,
    blurb: 'Portable lever hoist for pulling, tensioning and lifting in maintenance and rigging jobs.',
    specs: ['Capacity 0.75–9 ton', 'Short handle effort', 'Free-chain mode', 'Compact body']
  },
  {
    id: 'crane-hook-block',
    name: 'Forged Crane Hook & Hook Block',
    category: 'crane-parts',
    image: 'assets/img/cat-crane-parts.jpg',
    badge: 'Genuine',
    featured: true,
    blurb: 'Forged single and double hook blocks with safety latch, sheaves and thrust bearings.',
    specs: ['Capacity 1–50 ton', 'Forged steel', 'Safety latch included', 'Load tested']
  },
  {
    id: 'crane-wheel',
    name: 'Crane Wheel & Bearing Assembly',
    category: 'crane-parts',
    image: 'assets/img/cat-crane-parts.jpg',
    badge: '',
    featured: false,
    blurb: 'Replacement crane wheels, shafts and bearing housings to keep long-travel motion smooth.',
    specs: ['Diameter on request', 'Forged / cast steel', 'Matching bearings', 'OEM dimensions']
  },
  {
    id: 'crane-brake',
    name: 'Electro-Hydraulic Brake',
    category: 'crane-parts',
    image: 'assets/img/cat-crane-parts.jpg',
    badge: '',
    featured: false,
    blurb: 'Thruster and electro-hydraulic brakes for hoisting and travel drives with fast response.',
    specs: ['Drum or disc type', 'Adjustable torque', 'IP54 enclosure', 'Spare linings available']
  },
  {
    id: 'crane-buffer',
    name: 'Crane Buffer & End Stop',
    category: 'crane-parts',
    image: 'assets/img/cat-crane-parts.jpg',
    badge: '',
    featured: false,
    blurb: 'Energy absorbing buffers and rail end stops that protect the crane structure and runway.',
    specs: ['Polyurethane / spring', 'Rail mounted', 'Impact rated', 'Pair sets']
  },
  {
    id: 'rail-clamp-festoon',
    name: 'Rail Clamp & Festoon System',
    category: 'crane-parts',
    image: 'assets/img/cat-crane-parts.jpg',
    badge: '',
    featured: false,
    blurb: 'Rail clamps, cable trolleys and festoon wire rope systems for clean cable management.',
    specs: ['Heavy duty clips', 'Galvanised rope', 'Trolley sets', 'Corrosion resistant']
  },
  {
    id: 'busbar-system',
    name: 'Crane Busbar Conductor System',
    category: 'busbar',
    image: 'assets/img/cat-busbar.jpg',
    badge: '',
    featured: true,
    blurb: 'Insulated copper busbar system delivering stable power to cranes along the runway.',
    specs: ['63 A – 400 A', 'Copper / aluminium', 'IP23 insulated cover', 'Complete with joins']
  },
  {
    id: 'current-collector',
    name: 'Current Collector (Busbar Collector)',
    category: 'busbar',
    image: 'assets/img/cat-busbar.jpg',
    badge: '',
    featured: false,
    blurb: 'Spring-loaded current collectors with carbon or copper graphite shoes for low wear.',
    specs: ['Compatible with busbar', 'Carbon graphite shoe', 'Spring loaded arm', 'Easy replacement']
  },
  {
    id: 'festoon-trolley',
    name: 'Festoon Cable Trolley System',
    category: 'busbar',
    image: 'assets/img/cat-busbar.jpg',
    badge: '',
    featured: false,
    blurb: 'Cable festooning for hoists and cranes, supplied complete with wire rope and brackets.',
    specs: ['Trolley + rope', 'UV stabilised wheels', 'Loose or fixed ends', 'Custom lengths']
  },
  {
    id: 'crane-duty-motor',
    name: 'Crane Duty Electric Motor',
    category: 'motors-gearboxes',
    image: 'assets/img/cat-motor-gearbox.jpg',
    badge: '',
    featured: true,
    blurb: 'Crane duty motors built for frequent starting, reversing and high ambient temperatures.',
    specs: ['0.4–30 kW', '380–415 V / 50 Hz', 'Insulation class F', 'Squirrel cage']
  },
  {
    id: 'helical-gear-reducer',
    name: 'Helical Gear Reducer',
    category: 'motors-gearboxes',
    image: 'assets/img/cat-motor-gearbox.jpg',
    badge: '',
    featured: false,
    blurb: 'Hardened helical gearboxes for hoisting and long-travel drives with quiet operation.',
    specs: ['Ratios to order', 'Hardened gears', 'Oil lubricated', 'Foot / flange mount']
  },
  {
    id: 'pendant-station',
    name: 'Pendant Control Station',
    category: 'controls-safety',
    image: 'assets/img/cat-controls.jpg',
    badge: '',
    featured: false,
    blurb: 'Ergonomic push-button pendant stations with emergency stop and weatherproof housing.',
    specs: ['2–12 buttons', 'IP65 housing', 'Emergency stop', 'Coiled cable set']
  },
  {
    id: 'radio-remote',
    name: 'Radio Remote Control',
    category: 'controls-safety',
    image: 'assets/img/cat-controls.jpg',
    badge: '',
    featured: true,
    blurb: 'Wireless crane control so operators can work from a safe position on the floor.',
    specs: ['Up to 100 m range', 'Rechargeable battery', 'Multi-speed', 'Crane + hoist control']
  },
  {
    id: 'limit-switch',
    name: 'Limit Switch & Overload Protector',
    category: 'controls-safety',
    image: 'assets/img/cat-controls.jpg',
    badge: '',
    featured: false,
    blurb: 'Hoist limit switches and electronic overload protection to safeguard people and loads.',
    specs: ['Lever / gravity type', 'IP65 rated', 'Overload cut-off', 'Easy retrofit']
  },
  {
    id: 'wire-rope-sling',
    name: 'Wire Rope Sling Set',
    category: 'lifting-gear',
    image: 'assets/img/cat-lifting-gear.jpg',
    badge: 'In stock',
    featured: true,
    blurb: 'Machine-pressed wire rope slings with thimbles, made to the length your lifting plan needs.',
    specs: ['6–40 mm rope', 'Ferrule pressed', 'Custom length', 'Test certificate on request']
  },
  {
    id: 'shackles-hooks',
    name: 'Bow Shackle & Swivel Hook',
    category: 'lifting-gear',
    image: 'assets/img/cat-lifting-gear.jpg',
    badge: '',
    featured: false,
    blurb: 'Forged bow shackles, swivel hooks and eye bolts with clear safe working load marking.',
    specs: ['SWL 0.5–25 ton', 'Forged & galvanised', 'Screw pin / safety pin', 'Marked SWL']
  },
  {
    id: 'web-sling',
    name: 'Web Sling & Lifting Belt',
    category: 'lifting-gear',
    image: 'assets/img/cat-lifting-gear.jpg',
    badge: '',
    featured: false,
    blurb: 'Soft polyester web slings for finished goods, machinery and delicate surfaces.',
    specs: ['1–20 ton', 'Polyester webbing', 'Reinforced eyes', 'Colour coded by capacity']
  }
];

/**
 * The single content source for The Kashmiri Haveli showcase site.
 *
 * Rules for this file:
 * - Business facts (address, phone, hours, services) are supplied by the restaurant.
 * - Anything the restaurant has NOT supplied is stored as `null` and rendered in the
 *   UI through <Placeholder />, so nobody mistakes it for a fact.
 * - Never add prices, reviews, awards, founding dates or dish claims that were not given.
 */

export const business = {
  name: 'The Kashmiri Haveli',
  descriptor: 'Kashmiri restaurant on NH44 at Barsoo, Awantipora',
  phone: {
    display: '+91 99060 67000',
    dial: '+919906067000',
    whatsapp: '919906067000',
  },
  address: {
    line1: 'NH44, near J&K Bank, Barsoo',
    line2: 'Awantipora, Jammu & Kashmir 192121',
    full: 'NH44, near J&K Bank, Barsoo, Awantipora, Jammu & Kashmir 192121',
    mapsQuery: 'The Kashmiri Haveli, NH44, near J&K Bank, Barsoo, Awantipora, Jammu & Kashmir 192121',
  },
  hours: {
    opens: '9 AM',
    closes: '10 PM',
    days: 'Every day',
    opens24: '09:00',
    closes24: '22:00',
  },
  services: [
    { id: 'dine-in', label: 'Dine-in', note: 'Seating for families' },
    { id: 'takeaway', label: 'Takeaway', note: 'Call ahead to collect' },
    { id: 'curbside', label: 'Curbside pickup', note: 'Pull up outside and call' },
    { id: 'delivery', label: 'Delivery', note: 'Order by phone or WhatsApp' },
  ],
};

export const placeholderNotes = {
  history:
    "family history, founding year and the haveli's own story, to be supplied by the restaurant",
  prices: 'menu prices, to be supplied by the restaurant',
  menu: 'full menu and dish detail verification, to be supplied by the restaurant',
  pendingDish: 'photograph and description in preparation',
  captions: 'photo captions, to be supplied by the restaurant',
};

export const nav = [
  { id: 'story', label: 'Story', href: '#story' },
  { id: 'signature', label: 'Signature dishes', href: '#signature' },
  { id: 'menu', label: 'Menu', href: '#menu' },
  { id: 'gallery', label: 'Gallery', href: '#gallery' },
  { id: 'visit', label: 'Visit us', href: '#visit' },
];

export const hero = {
  headlineLines: ['Kashmiri cooking,', 'served the', 'haveli way.'],
  support:
    'Dine-in, takeaway, curbside pickup and delivery at Barsoo, Awantipora. Open 9 AM to 10 PM, every day.',
  image: {
    src: '/images/hero-wazwan-trami.jpg',
    alt: 'A wazwan spread on a copper trami: saffron rice, curries in small copper bowls, naan and onion, steam rising over a walnut table.',
    width: 2048,
    height: 1152,
  },
};

export const story = {
  heading: 'Our Story',
  lead: 'A haveli is a house built around a courtyard, and around a kitchen that keeps it warm.',
  paragraphs: [
    'Guests in a Kashmiri home are seated first and tea follows: kahwa with saffron and almonds, poured until you say stop. Meals arrive on one trami that everyone reaches into. Our dining room is set for that — long tables, family groups, dishes meant to be passed around.',
    'The kitchen runs from 9 in the morning to the last order before 10 at night. Kashmiri classics sit on the menu beside wazwan dishes, breads and rice, with kahwa at either end of the meal.',
  ],
  quote: {
    text: 'The trami goes in the middle of the table, and everyone helps themselves from the same plate.',
    attribution: null,
  },
  images: {
    ceiling: {
      src: '/images/story-khatamband.jpg',
      alt: 'Khatamband ceiling of interlocking carved wooden star panels with warm daylight across the joints.',
      width: 900,
      height: 1200,
    },
    room: {
      src: '/images/story-haveli-room.jpg',
      alt: 'Dining room with carved lattice windows, low benches and cushions, a copper samovar on a side table.',
      width: 900,
      height: 1125,
    },
  },
  history: null,
};

export const signatureDishes = [
  {
    id: 'trout',
    name: 'Trout',
    description: 'Whole trout from Kashmir, scored and rubbed with spices, fried until the skin crisps.',
    image: '/images/dish-trout.jpg',
    imageAlt: 'Fried Kashmiri trout on an enamel plate with lemon wedges, onion and coriander.',
    width: 1024,
    height: 1280,
    state: 'ready',
  },
  {
    id: 'butter-chicken',
    name: 'Butter Chicken',
    description: 'Tandoor-cooked chicken in a tomato and butter gravy, finished with cream.',
    image: '/images/dish-butter-chicken.jpg',
    imageAlt: 'Butter chicken in a copper handi with a swirl of cream, warm naan torn beside it.',
    width: 1024,
    height: 1280,
    state: 'ready',
  },
  {
    id: 'rogan-josh',
    name: 'Rogan Josh',
    description: null,
    image: null,
    imageAlt: null,
    width: null,
    height: null,
    state: 'pending',
    placeholder: placeholderNotes.pendingDish,
  },
  {
    id: 'gushtaba',
    name: 'Gushtaba',
    description: null,
    image: null,
    imageAlt: null,
    width: null,
    height: null,
    state: 'pending',
    placeholder: placeholderNotes.pendingDish,
  },
];

export const menu = [
  {
    id: 'starters',
    label: 'Starters',
    blurb: 'Small plates and kebabs to open the meal.',
    items: [
      {
        id: 'nadru-monje',
        name: 'Nadru Monje',
        description: 'Lotus stem slices in a gram-flour batter, fried until crisp.',
        price: null,
        tags: ['veg'],
      },
      {
        id: 'chicken-kanti',
        name: 'Chicken Kanti',
        description: 'Chicken cubes marinated with Kashmiri spices, grilled with onion and capsicum.',
        price: null,
        tags: ['non-veg', 'signature'],
      },
      {
        id: 'tabak-maaz',
        name: 'Tabak Maaz',
        description: 'Lamb ribs simmered in milk, then fried until the fat crisps.',
        price: null,
        tags: ['non-veg'],
      },
      {
        id: 'matschgand',
        name: 'Matschgand',
        description: 'Minced lamb kebab cooked in a thin red gravy.',
        price: null,
        tags: ['non-veg'],
      },
      {
        id: 'paneer-kanti',
        name: 'Paneer Kanti',
        description: 'Paneer cubes grilled with onion and capsicum in the same spice rub.',
        price: null,
        tags: ['veg'],
      },
    ],
  },
  {
    id: 'wazwan',
    label: 'Wazwan',
    blurb: 'Slow-cooked wazwan dishes, made to be shared.',
    items: [
      {
        id: 'rogan-josh',
        name: 'Rogan Josh',
        description: 'Lamb in a red gravy built on Kashmiri chillies, fennel and asafoetida.',
        price: null,
        tags: ['non-veg', 'signature'],
      },
      {
        id: 'gushtaba',
        name: 'Gushtaba',
        description: 'Minced mutton meatballs cooked in a curd gravy.',
        price: null,
        tags: ['non-veg', 'signature'],
      },
      {
        id: 'rista',
        name: 'Rista',
        description: 'Minced mutton meatballs in a red chilli gravy.',
        price: null,
        tags: ['non-veg'],
      },
      {
        id: 'yakhni',
        name: 'Yakhni',
        description: 'Lamb cooked in a curd gravy with fennel and cardamom.',
        price: null,
        tags: ['non-veg'],
      },
      {
        id: 'daniwal-korma',
        name: 'Daniwal Korma',
        description: 'Lamb cooked with coriander, yoghurt and whole spices.',
        price: null,
        tags: ['non-veg'],
      },
    ],
  },
  {
    id: 'breads-rice',
    label: 'Breads & Rice',
    blurb: 'From the tandoor and the rice pot.',
    items: [
      {
        id: 'girda',
        name: 'Girda',
        description: 'Round Kashmiri flatbread with a sunken centre.',
        price: null,
        tags: ['veg'],
      },
      {
        id: 'lavasa',
        name: 'Lavasa',
        description: 'Thin Kashmiri flatbread cooked on the griddle.',
        price: null,
        tags: ['veg'],
      },
      {
        id: 'kulcha',
        name: 'Kulcha',
        description: 'Layered flatbread with sesame on top.',
        price: null,
        tags: ['veg'],
      },
      {
        id: 'kashmiri-pulao',
        name: 'Kashmiri Pulao',
        description: 'Rice with saffron, whole spices and dry fruit.',
        price: null,
        tags: ['veg'],
      },
      {
        id: 'steamed-rice',
        name: 'Steamed Rice',
        description: 'Plain long-grain rice.',
        price: null,
        tags: ['veg'],
      },
    ],
  },
  {
    id: 'kahwa-desserts',
    label: 'Kahwa & Desserts',
    blurb: 'Tea at the end of the table, and something sweet.',
    items: [
      {
        id: 'kahwa',
        name: 'Kahwa',
        description: 'Green tea with saffron, cardamom, cinnamon and slivered almonds.',
        price: null,
        tags: ['veg', 'signature'],
      },
      {
        id: 'noon-chai',
        name: 'Noon Chai',
        description: 'Pink salt tea made with milk.',
        price: null,
        tags: ['veg'],
      },
      {
        id: 'phirni',
        name: 'Phirni',
        description: 'Ground rice pudding, served chilled.',
        price: null,
        tags: ['veg'],
      },
      {
        id: 'shufta',
        name: 'Shufta',
        description: 'Dry fruit and paneer in saffron syrup.',
        price: null,
        tags: ['veg'],
      },
    ],
  },
];

export const gallery = [
  {
    id: 'ceiling',
    src: '/images/story-khatamband.jpg',
    alt: 'Star-patterned khatamband ceiling in carved wood, lit from a window.',
    shape: 'tall',
    width: 900,
    height: 1200,
  },
  {
    id: 'courtyard',
    src: '/images/gallery-courtyard.jpg',
    alt: 'Haveli courtyard at dusk with carved wooden balconies, chinar trees and lantern-lit tables.',
    shape: 'wide',
    width: 1200,
    height: 900,
  },
  {
    id: 'family-trami',
    src: '/images/gallery-family-trami.jpg',
    alt: 'A family reaching into one large copper trami of rice and curries at a long wooden table.',
    shape: 'tall',
    width: 900,
    height: 1125,
  },
  {
    id: 'spices',
    src: '/images/gallery-spices.jpg',
    alt: 'Kashmiri spices laid out on cream linen: saffron, cinnamon, cardamom, dried chillies and fennel.',
    shape: 'square',
    width: 1000,
    height: 1000,
  },
  {
    id: 'samovar',
    src: '/images/kehwa-samovar.jpg',
    alt: 'Kahwa poured from a copper samovar into a small glass, saffron threads and almonds in the tea.',
    shape: 'wide',
    width: 1200,
    height: 900,
  },
  {
    id: 'window',
    src: '/images/gallery-window.jpg',
    alt: 'Carved lattice window with daylight falling on cream cushions and a folded pashmina.',
    shape: 'tall',
    width: 900,
    height: 1200,
  },
  {
    id: 'girda',
    src: '/images/gallery-girda.jpg',
    alt: 'Fresh girda flatbread torn open on a cream cloth beside a small bowl of butter.',
    shape: 'square',
    width: 1000,
    height: 1000,
  },
  {
    id: 'kahwa-cups',
    src: '/images/gallery-kahwa-cups.jpg',
    alt: 'Three glasses of amber kahwa on a brass tray with cardamom pods scattered around.',
    shape: 'wide',
    width: 1200,
    height: 900,
  },
  {
    id: 'room',
    src: '/images/story-haveli-room.jpg',
    alt: 'Dining room with lattice screens, low benches with cushions and a copper samovar.',
    shape: 'square',
    width: 1000,
    height: 1000,
  },
];

export const kehwa = {
  heading: 'Kehwa & Chai',
  intro: 'The kettle goes on before the doors open.',
  steps: [
    {
      id: 'leaf',
      title: 'Leaf',
      body: 'Green tea leaves go into cold water and come up slowly. Nothing is boiled hard; the leaf is coaxed.',
    },
    {
      id: 'spice',
      title: 'Spice',
      body: 'Saffron, cardamom, cinnamon and slivered almonds are added while the liquor turns amber.',
    },
    {
      id: 'pour',
      title: 'Pour',
      body: 'Poured hot into small glasses and refilled until you turn the glass over. Noon chai is the other pot: milk, salt, a pinch of soda, and the pink it takes from the leaves.',
    },
  ],
  closingLine: 'Tea is the first thing set down and the last thing cleared.',
  image: {
    src: '/images/kehwa-samovar.jpg',
    alt: 'Copper samovar pouring amber kahwa into a glass cup, steam rising from the surface.',
    width: 1200,
    height: 675,
  },
};

export const footer = {
  note: 'Placeholder content on this page — the story, dish write-ups and prices — is marked in brackets until the restaurant supplies it.',
  copyright: `© ${new Date().getFullYear()} ${business.name}`,
};

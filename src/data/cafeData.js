/**
 * Verified business, menu, review, and photography data for
 * The Bamboo Cafe by Anaya — sourced exclusively from the café's
 * official Google Maps listing, photographed printed menu, and
 * official Instagram profile (@thebamboocafebyanaya).
 */

export const CAFE_INFO = {
  name: 'The Bamboo Cafe',
  byline: 'by Anaya',
  fullName: 'The Bamboo Cafe by Anaya',
  tagline: 'Good Food • Good Mood • Good Company',
  bio: 'A Cozy Place for Good Food, Live Music & Beautiful Moments.',
  address: '1st Floor, Dream City Hotel, Dhirenpara, near ISBT Flyover, Garchuk, Guwahati, Assam 781035',
  shortAddress: '1st Floor, Dream City Hotel, near ISBT Flyover, Garchuk, Guwahati',
  plusCode: '4P89+CJ Guwahati, Assam',
  coordinates: { lat: 26.1160817, lng: 91.7191159 },
  phoneDisplay: '+91 99676 63017',
  phoneHref: 'tel:+919967663017',
  hoursDaily: '10:30 AM – 11:00 PM',
  hoursNote: 'Open Monday – Sunday',
  liveMusicSchedule: 'Every Friday, Saturday & Sunday · 6:00 PM – 11:00 PM',
  liveMusicSubtitle: 'Live vocals, a different voice every night — plus open-mic guest singing',
  rating: '4.9',
  reviewCount: 215,
  pricePerPerson: '₹200–400',
  attributes: ['Women-Owned', 'LGBTQ+ Friendly', 'Live Music', 'Dine-In'],
  instagramUrl: 'https://www.instagram.com/thebamboocafebyanaya/',
  instagramHandle: '@thebamboocafebyanaya',
  zomatoOrderUrl:
    'https://www.zomato.com/guwahati/the-bamboo-cafe-by-anaya-kala-pahar/order',
  mapsShortUrl: 'https://maps.app.goo.gl/XJNstHDmVvjSGE7U9',
  mapsPlaceUrl:
    'https://www.google.com/maps/place/The+Bamboo+Cafe+By+Anaya/@26.1160817,91.7191159,17z/data=!3m1!4b1!4m6!3m5!1s0x375a5d8fe89c2735:0xe3f06c3708547569!8m2!3d26.1160817!4d91.7191159!16s%2Fg%2F11nvjfl7q3',
  mapsEmbedUrl:
    'https://maps.google.com/maps?q=26.1160817,91.7191159&z=16&output=embed',
};

export const SIGNATURE_SHOWCASE = [
  {
    id: 'anaya-biryani',
    title: "Anaya's Style Biryani",
    category: "Anaya's Kitchen",
    price: '₹229 Half · ₹399 Full',
    description:
      'Fragrant basmati rice slow-cooked with signature spices and served warm in classic ceramic bowls.',
    image: '/images/instagram/post-04-biryani-bowl.jpg',
    alt: 'Biryani bowl topped with boiled egg halves served at The Bamboo Cafe by Anaya',
    badge: 'Signature Dish',
  },
  {
    id: 'citrus-cooler',
    title: 'Citrus & Mint Cooler',
    category: 'Café Coolers',
    price: 'Ask in-café',
    description:
      'Chilled sparkling citrus and crushed fresh mint served tall — best enjoyed alongside acoustic melodies.',
    image: '/images/maps/citrus-mint-cooler.jpg',
    alt: 'Tall glass of fresh citrus and mint cooler at a wooden table with live singer in background',
    badge: 'Guest Favorite',
  },
  {
    id: 'cold-coffee',
    title: 'Classic Cold Coffee',
    category: 'Zero Bad Moods',
    price: 'Ask in-café',
    description:
      'Rich whipped coffee layered with dark chocolate drizzle — crafted for unhurried Guwahati afternoons.',
    image: '/images/instagram/post-08-cold-coffee.jpg',
    alt: 'Cold Coffee with chocolate drizzle featured by The Bamboo Cafe by Anaya',
    badge: 'Café Classic',
  },
  {
    id: 'bites-cappuccino',
    title: 'Crispy Bites & Hot Coffee',
    category: 'All-Day Bites',
    price: 'From ₹140',
    description:
      'Golden crispy starters, fries, dips, and frothy ceramic-cup coffee made for sharing with friends.',
    image: '/images/instagram/post-10-fries-croquettes.jpg',
    alt: 'Crispy croquettes, golden fries with dip, and hot frothy cappuccino at The Bamboo Cafe by Anaya',
    badge: 'All-Day Pairing',
  },
];

/**
 * Complete menu transcribed directly from the café's official printed menu
 * photographed on Google Maps (/images/maps/printed-menu.jpg).
 * Easy to edit or extend whenever the café updates its seasonal menu.
 */
export const MENU_CATEGORIES = [
  {
    id: 'anayas-kitchen',
    label: "Anaya's Kitchen",
    subtitle: 'Recipes close to my heart, made my way.',
    items: [
      { name: 'Jeera Mirchi Chicken', price: '₹329' },
      { name: "Anaya's Green Chicken", price: '₹329' },
      { name: "Anaya's White Chicken", price: '₹339' },
      { name: "Anaya's Lemon Chicken", price: '₹329' },
      { name: "Anaya's Style Biryani", price: '₹229 / ₹399', note: 'Half / Full' },
      { name: "Anaya's Signature Chicken Kebab", price: '₹289' },
      { name: "Anaya's Shami Kebab", price: '₹259' },
      { name: "Anaya's Prawns Green Masala", price: '₹429' },
      { name: "Anaya's Indian-Style Prawn Fry", price: '₹399' },
      { name: "Anaya's Exotic Fish with Boiled Vegetables", price: '₹399' },
      { name: "Anaya's Keema Pav", price: '₹249' },
      { name: "Anaya's Keema & Masoor Pulao", price: '₹249' },
      { name: "Anaya's Special Kheer", price: '₹179' },
      { name: "Anaya's Mithi Rice", price: '₹179' },
    ],
  },
  {
    id: 'biryani',
    label: 'Biryani',
    subtitle: 'Slow-cooked, fragrant & made for sharing. Half for 1 · Full for 2.',
    items: [
      { name: 'Veg Biryani', price: '₹179 / ₹299', note: 'Half / Full' },
      { name: 'Chicken Biryani', price: '₹199 / ₹349', note: 'Half / Full' },
      { name: 'Fish Biryani', price: '₹229 / ₹399', note: 'Half / Full' },
      { name: 'Prawns Biryani', price: '₹249 / ₹449', note: 'Half / Full' },
    ],
  },
  {
    id: 'all-day-bites',
    label: 'All-Day Bites',
    subtitle: 'For breakfast, late lunches & everything in between.',
    items: [
      { name: 'Chicken Omelette', price: '₹199' },
      { name: 'French Toast', price: '₹189' },
      { name: 'Kolkata Egg Chop', price: '₹159' },
      { name: 'Chicken Steam Momo', price: '₹150' },
      { name: 'Chicken Fry Momo', price: '₹170' },
      { name: 'Chicken Kurkure Momo', price: '₹190' },
      { name: 'Veg Cheese Momo', price: '₹140' },
      { name: 'Veg Kurkure Momo', price: '₹160' },
    ],
  },
  {
    id: 'mains',
    label: 'Veg & Mutton Mains',
    subtitle: "Good food shouldn't need meat to be memorable — plus slow-cooked home comfort.",
    items: [
      { name: 'Paneer Butter Masala', price: '₹269', note: 'Vegetarian' },
      { name: 'Dal Makhani', price: '₹229', note: 'Vegetarian' },
      { name: 'Malai Kofta', price: '₹289', note: 'Vegetarian' },
      { name: 'Mutter Mushroom', price: '₹249', note: 'Vegetarian' },
      { name: 'Chilli Paneer (Dry / Gravy)', price: '₹249', note: 'Vegetarian' },
      { name: 'Home-Style Mutton Korma', price: '₹399', note: 'Mutton Main Course' },
    ],
  },
  {
    id: 'seafood',
    label: 'Fish & Seafood',
    subtitle: 'Fresh, comforting & beautifully prepared.',
    items: [
      { name: 'Lemon Butter Pepper', price: '₹219 / ₹259' },
      { name: 'Fish with Mashed Potato', price: 'Ask in-café' },
      { name: 'Fish Paturi', price: '₹329' },
      { name: 'Prawns Butter Garlic', price: '₹429' },
    ],
  },
  {
    id: 'rice-pulao',
    label: 'Rice & Pulao',
    subtitle: 'Fragrant, comforting & made for the table.',
    items: [
      { name: 'Plain Rice', price: '₹119' },
      { name: 'Jeera Rice', price: '₹149' },
      { name: 'Peas Pulao', price: '₹179' },
      { name: 'Kashmiri Pulao', price: '₹229' },
    ],
  },
  {
    id: 'beverages',
    label: 'Café Beverages',
    subtitle: 'Featured on our official Instagram & guest reviews (in-café menu pricing).',
    items: [
      { name: 'Cold Coffee', price: 'Ask in-café', note: 'Zero Bad Moods' },
      { name: 'Fresh Citrus & Mint Cooler', price: 'Ask in-café', note: 'House Cooler' },
      { name: 'Hot Frothy Cappuccino', price: 'Ask in-café', note: 'Fresh Brew' },
      { name: 'Blue Lagoon', price: 'Ask in-café', note: 'Guest Highlight' },
    ],
  },
];

export const AMBIENCE_CHAPTERS = [
  {
    id: 'daylight',
    eyebrow: '01 · Natural Light & Greenery',
    title: 'Sunlit Windows Above Garchuk',
    description:
      'Floor-to-ceiling glass frames lush indoor pothos, woven bamboo pendant lights, and rattan chairs — a calm daytime haven overlooking the ISBT Flyover.',
    image: '/images/maps/interior-windows-seating.jpg',
    alt: 'Daylight window seating with rattan chairs, indoor plants, and woven bamboo lamps',
    highlight: 'Open Daily from 10:30 AM',
  },
  {
    id: 'lounge',
    eyebrow: '02 · Tactile Bamboo Craft',
    title: 'Emerald Banquettes & Macramé Walls',
    description:
      'Hand-knotted cream macramé, rich walnut-toned wood slats, emerald velvet sofas, and a warm "Good Vibes Only" glow invite you to settle in for hours.',
    image: '/images/maps/emerald-banquette-neon.jpg',
    alt: 'Emerald velvet banquette sofa, macramé wall hangings, and Good Vibes Only neon sign',
    highlight: 'Cozy Corners for Every Group',
  },
  {
    id: 'livemusic',
    eyebrow: '03 · Weekend Soundtracks',
    title: 'Live Music & Open-Mic Evenings',
    description:
      'Every Friday, Saturday, and Sunday from 6 PM to 11 PM, acoustic vocals fill the room — and guests are warmly invited to step up to the mic and sing along.',
    image: '/images/maps/live-singing-stage.jpg',
    alt: 'Live acoustic singer on the warmly lit corner stage with guitar and woven lights',
    highlight: 'Fri – Sun · 6:00 PM – 11:00 PM',
  },
  {
    id: 'hospitality',
    eyebrow: '04 · Heartfelt Hospitality',
    title: "Anaya's Warm Welcome",
    description:
      'Thoughtfully hosted and women-owned, every visit feels personal — from your first greeting at the sage-green counter to the last song of the evening.',
    image: '/images/instagram/post-12-reception-counter.jpg',
    alt: 'Warm welcome at the wooden reception counter beneath the sage-green Bamboo Cafe sign',
    highlight: '4.9 ★ Across 215 Reviews',
  },
];

export const GALLERY_PHOTOS = [
  {
    id: 'g1',
    src: '/images/maps/table-interior-detail.jpg',
    title: 'Golden Hour Lantern Canopy',
    caption: 'Clustered woven bamboo pendant lights casting warm evening patterns across the dining room.',
    category: 'Interior & Vibe',
    source: 'Google Maps',
    aspect: 'wide',
  },
  {
    id: 'g2',
    src: '/images/maps/emerald-banquette-neon.jpg',
    title: 'Good Vibes Only Lounge',
    caption: 'Emerald tufted seating, handcrafted macramé, and slatted timber paneling.',
    category: 'Interior & Vibe',
    source: 'Google Maps',
    aspect: 'wide',
  },
  {
    id: 'g3',
    src: '/images/maps/citrus-mint-cooler.jpg',
    title: 'Citrus Mint Cooler & Live Vocals',
    caption: 'A chilled citrus-mint cooler with live acoustic music glowing in the background.',
    category: 'Food & Drinks',
    source: 'Google Maps',
    aspect: 'tall',
  },
  {
    id: 'g4',
    src: '/images/maps/live-singing-stage.jpg',
    title: 'The Acoustic Stage',
    caption: 'Warm LED stage plinth, acoustic guitar, and intimate live vocals.',
    category: 'Live Music',
    source: 'Google Maps',
    aspect: 'tall',
  },
  {
    id: 'g5',
    src: '/images/maps/logo-wall-counter.jpg',
    title: 'The Bamboo Cafe Signature Wall',
    caption: 'Sage-green feature wall with botanical leaf motif and woven pendant clusters.',
    category: 'Interior & Vibe',
    source: 'Google Maps',
    aspect: 'standard',
  },
  {
    id: 'g6',
    src: '/images/instagram/post-04-biryani-bowl.jpg',
    title: 'Signature Biryani Bowl',
    caption: 'Slow-cooked aromatic biryani garnished with boiled egg halves and raita.',
    category: 'Food & Drinks',
    source: 'Instagram',
    aspect: 'tall',
  },
  {
    id: 'g7',
    src: '/images/maps/dining-evening-view.jpg',
    title: 'Evening Table & Fairy Lights',
    caption: 'Cozy evening dining beside glowing window fairy lights and acoustic mics.',
    category: 'Interior & Vibe',
    source: 'Google Maps',
    aspect: 'tall',
  },
  {
    id: 'g8',
    src: '/images/instagram/post-08-cold-coffee.jpg',
    title: 'Cold Coffee — Zero Bad Moods',
    caption: 'Swirled chocolate cold coffee straight from our official Instagram showcase.',
    category: 'Food & Drinks',
    source: 'Instagram',
    aspect: 'standard',
  },
  {
    id: 'g9',
    src: '/images/instagram/post-01-live-music.jpg',
    title: 'Musical Weekends (Fri–Sun)',
    caption: 'Live vocals, a different voice every night — 6 PM to 11 PM.',
    category: 'Live Music',
    source: 'Instagram',
    aspect: 'standard',
  },
  {
    id: 'g10',
    src: '/images/maps/interior-windows-seating.jpg',
    title: 'Daylight Window Tables',
    caption: 'Sunlit cane seating surrounded by indoor greenery.',
    category: 'Interior & Vibe',
    source: 'Google Maps',
    aspect: 'wide',
  },
  {
    id: 'g11',
    src: '/images/instagram/post-10-fries-croquettes.jpg',
    title: 'Golden Bites & Cappuccino',
    caption: 'Crispy snacks, creamy dip, fries, and a warm cup of coffee.',
    category: 'Food & Drinks',
    source: 'Instagram',
    aspect: 'tall',
  },
  {
    id: 'g12',
    src: '/images/instagram/post-07-velvet-banquette.jpg',
    title: 'The Golden Emblem Corner',
    caption: 'Backlit circular emblem on wood slats paired with sage velvet armchairs.',
    category: 'Interior & Vibe',
    source: 'Instagram',
    aspect: 'standard',
  },
  {
    id: 'g13',
    src: '/images/maps/woven-pendants-dining.jpg',
    title: 'Woven Bamboo Craftsmanship',
    caption: 'Hand-woven cane chandeliers illuminating the sage-green reception bar.',
    category: 'Interior & Vibe',
    source: 'Google Maps',
    aspect: 'tall',
  },
  {
    id: 'g14',
    src: '/images/maps/printed-menu.jpg',
    title: 'Official Printed Café Menu',
    caption: 'Our full printed dining menu photographed in-café.',
    category: 'Food & Drinks',
    source: 'Google Maps',
    aspect: 'tall',
  },
];

export const VERIFIED_REVIEWS = [
  {
    author: 'Shubham Naik',
    badge: 'Local Guide · 5★',
    quote:
      'Really loved this cafe. The food is great and the vibe is super chill. The best part is that you can actually get up and sing your own songs, almost like a karaoke bar. The owner is super friendly and is an amazing singer too!',
  },
  {
    author: 'Diyashree Baruah',
    badge: 'Google Review · 5★',
    quote:
      'Really loved this place. The cafe is so pretty and the ambience is really nice. The owner was also super sweet and welcoming. We tried the Blue Lagoon, chicken pasta, chicken fried rice and their special.',
  },
  {
    author: 'Yubraj Das',
    badge: 'Local Guide · 5★',
    quote:
      'The ambience is too good and cozy, also the food is very tasty. It was our first visit — we enjoyed the live singing so much, will surely come again.',
  },
];

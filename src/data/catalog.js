// Single source of truth for every product sold on yuyk.in.
// Used by the storefront (React) AND the order API (src/server/orderApi.js),
// so prices / ids / variants can never drift apart.
//
// NOTE: Prices for the new products are a first pass — edit them here only.

export const INSTAGRAM_URL = 'https://www.instagram.com/yohesh._.life/';

// Default YUYK colourways (kept exactly as before so old carts/orders still validate)
export const YUYK_VARIANTS = [
  { name: 'Cyber Orange', hex: '#FF7A00' },
  { name: 'Cosmonaut Blue', hex: '#154586' },
  { name: 'Chunky Red', hex: '#ED4027' },
  { name: 'Ivory Cream', hex: '#FEF5E1', border: '#14141433' }
];

const ORANGE = [{ name: 'Cyber Orange', hex: '#FF7A00' }];

export const PRODUCTS = [
  // ---------- Existing YUYK products ----------
  {
    id: 'desktop-buddy-main',
    title: 'YUYK / pre-order.',
    shortName: 'YUYK Desktop Pet',
    type: 'Desktop Pet · Cyber Orange',
    tagline: 'A tactile desktop pet with animated pixel-face moods. Happy, cool, angry or sleepy, depending on its day.',
    price: 750,
    originalPrice: 999,
    image: '/assets/desktop-buddy-main.jpg',
    altImage: '/assets/products/yuyk-real.webp',
    badge: 'In Stock',
    category: 'yuyk',
    variants: YUYK_VARIANTS
  },
  {
    id: 'desktop-buddy-expressions',
    title: 'YUYK / Expressive Edition.',
    type: 'Desktop Pet · 4 Animated Moods',
    price: 750,
    originalPrice: 999,
    image: '/assets/desktop-buddy-expressions.jpg',
    altImage: '/assets/desktop-buddy-wink.jpg',
    badge: 'In Stock',
    category: 'yuyk',
    hidden: true, // duplicate of the main YUYK listing; kept so older orders still validate
    variants: YUYK_VARIANTS
  },

  // ---------- New drops (from @yohesh._.life) ----------
  {
    id: 'partha-desktop-robot',
    shortName: 'Partha Robot',
    title: 'Partha / Desktop Robot.',
    type: 'Desktop Robot · OLED Face',
    tagline: 'Our ₹800 desk buddy with an OLED face, a swivel neck and a lot of attitude. Build it yourself or get it ready-made.',
    price: 800,
    originalPrice: 1199,
    image: '/assets/products/partha-main.webp',
    altImage: '/assets/products/partha-alt.webp',
    badge: 'New',
    category: 'new',
    reel: 'https://www.instagram.com/reel/Dghpsm2yIYr/',
    variants: ORANGE
  },
  {
    id: 'smart-switch-mini',
    shortName: 'Smart Switch',
    title: 'Mini Smart Switch.',
    type: 'Home Automation · ESP32 + Relay',
    tagline: 'Turns your old switchboard smart. Control lights and fans from your phone, set schedules, no rewiring the house.',
    price: 499,
    originalPrice: 699,
    image: '/assets/products/smart-switch-main.webp',
    altImage: '/assets/products/smart-switch-alt.webp',
    badge: 'New',
    category: 'home',
    reel: 'https://www.instagram.com/reel/DgPmiYqyvxt/',
    variants: [
      { name: '1 Channel', hex: '#FF7A00' },
      { name: '2 Channel', hex: '#ED4027' }
    ]
  },
  {
    id: 'nfc-keychain',
    shortName: 'NFC Keychain',
    title: 'NFC Tap Keychain.',
    type: 'Smart Accessory · NFC',
    tagline: 'Tap it on any phone and it opens your Instagram, or your Licence and RC. 3D printed, with an NFC chip inside.',
    price: 149,
    originalPrice: 249,
    image: '/assets/products/nfc-keychain-main.webp',
    altImage: '/assets/products/nfc-keychain-alt.webp',
    badge: 'New',
    category: 'new',
    reel: 'https://www.instagram.com/reel/DgnAfOqNNMP/',
    variants: [
      { name: 'Instagram Tag', hex: '#FF7A00' },
      { name: 'Licence + RC Tag', hex: '#154586' }
    ]
  },
  {
    id: 'butterfly-hair-clip',
    shortName: 'Butterfly Clip',
    title: 'Flying Butterfly Clip.',
    type: 'Hair Clip · Flapping Wings',
    tagline: 'A 3D printed butterfly hair clip with a tiny servo inside, so the wings actually flap.',
    price: 250,
    originalPrice: 399,
    image: '/assets/products/butterfly-clip-main.webp',
    altImage: '/assets/products/butterfly-clip-alt.webp',
    badge: 'New',
    category: 'new',
    reel: 'https://www.instagram.com/reel/DgT6zoqt9ch/',
    variants: [{ name: 'Electric Blue Wings', hex: '#3B5BFF' }]
  }
];

export const SHOP_PRODUCTS = PRODUCTS.filter((p) => !p.hidden);
export const NEW_PRODUCTS = PRODUCTS.filter((p) => p.category === 'new' || p.category === 'home');
export const YUYK_PRODUCTS = PRODUCTS.filter((p) => p.category === 'yuyk');

export function getProduct(id) {
  return PRODUCTS.find((p) => p.id === id);
}

export function getVariants(product) {
  return (product && product.variants && product.variants.length ? product.variants : YUYK_VARIANTS);
}

// Real photos from the Instagram page, shown in the "Real builds" strip.
export const REAL_POSTS = [
  { image: '/assets/products/yuyk-real.webp', label: 'YUYK on the desk', href: 'https://www.instagram.com/reel/DgZcbMnymKJ/' },
  { image: '/assets/products/partha-main.webp', label: 'Partha says hi', href: 'https://www.instagram.com/reel/DgmDKY-N7Bf/' },
  { image: '/assets/products/smart-switch-main.webp', label: 'Old switchboard → smart', href: 'https://www.instagram.com/reel/DgPmiYqyvxt/' },
  { image: '/assets/products/butterfly-clip-alt.webp', label: 'Electric butterfly', href: 'https://www.instagram.com/reel/DgXRZIcS0w0/' },
  { image: '/assets/products/nfc-keychain-main.webp', label: 'NFC licence keychain', href: 'https://www.instagram.com/reel/Dgr2UUEy6Py/' },
  { image: '/assets/products/partha-alt.webp', label: 'Partha build series', href: 'https://www.instagram.com/reel/DgctxaiS3JV/' }
];

/**
 * bloomie. health & wellness — Storefront Configuration & Product Catalog
 */

const SITE_CONFIG = {
  brandName: "bloomie.",
  brandSubtitle: "health & wellness",
  tagline: "a little space to bloom ♡",
  whatsappUrl: "https://wa.link/w9wt1h",
};

const CATEGORIES = [
  { id: "all", label: "All Products", icon: "grid" },
  { id: "protein", label: "Protein & Energy", icon: "bolt" },
  { id: "immunity", label: "Immunity", icon: "shield" },
  { id: "antioxidant", label: "Antioxidant", icon: "spark" },
  { id: "gut", label: "Gut Health", icon: "leaf" },
  { id: "bundles", label: "Bundles & Promos", icon: "gift" },
];

// Prices in Malaysian ringgit (RM).
const PRODUCTS = [
  {
    id: "protein-pagi-set",
    name: "Protein Pagi Set (Shake & C)",
    subtitle: "2× ESP + Vita-C Plus · Free 400ml Shaker",
    categories: ["bundles", "protein"],
    image: "assets/images/product-protein-pagi-set.jpg",
    price: 380.0,
    originalPrice: 400.0,
    badge: "5% Off + Free Shaker",
    badgeTone: "promo",
    rating: "4.9",
    reviews: "1.2k",
    description:
      "Two essentials. One simple habit. A stronger start to every day. Includes both ESP flavours, Sustained Release Vita-C Plus, and a complimentary 400ml shaker.",
    highlights: [
      "ESP Mixed Soy Protein Isolate — Natural Vanilla (852g)",
      "ESP Mixed Soy Protein Isolate — Natural Strawberry (710g)",
      "Sustained Release Vita-C Plus™ (180 Tablets)",
      "Save 5% (Save RM20.00 on set promo)",
      "FREE 400ml Shaker (Green & Purple, GW0145) while stocks last",
    ],
    promoNote: "Protein Pagi Set @ 5% Off · T&C apply.",
  },
  {
    id: "esp-vanilla",
    name: "ESP Mixed Soy Protein — Vanilla",
    subtitle: "Natural Vanilla Flavour · 852g (30 Servings)",
    categories: ["protein"],
    image: "assets/images/product-esp-vanilla.jpg",
    price: 172.0,
    originalPrice: null,
    badge: "Best Seller",
    badgeTone: "wine",
    rating: "4.9",
    reviews: "984",
    description:
      "Smooth, creamy plant-based soy protein isolate crafted for sustained daily energy, lean muscle support, and easy morning shakes.",
    highlights: [
      "14g soy protein per serving (0g trans fatty acid, 0mg cholesterol)",
      "High in calcium with 7 B-vitamins",
      "Soy protein helps to reduce cholesterol*",
      "Net weight 852g · 30 servings per canister",
    ],
    promoNote: "Available individually or in the Protein Pagi Set (5% Off).",
  },
  {
    id: "esp-strawberry",
    name: "ESP Mixed Soy Protein — Strawberry",
    subtitle: "Natural Strawberry Flavour · 710g",
    categories: ["protein"],
    image: "assets/images/product-esp-strawberry.jpg",
    price: 172.0,
    originalPrice: null,
    badge: "Fan Favourite",
    badgeTone: "rose",
    rating: "4.8",
    reviews: "743",
    description:
      "Lightly fruity natural strawberry soy protein blend for a refreshing breakfast shake or midday pick-me-up without heaviness.",
    highlights: [
      "14g soy protein per serving with 0g trans fatty acid",
      "High in calcium with 7 B-vitamins",
      "Naturally flavoured with real strawberry notes",
      "Net weight 710g per canister",
    ],
    promoNote: "Pair with Vita-C Plus in the Protein Pagi Set to save 5%.",
  },
  {
    id: "vita-c-plus",
    name: "Sustained Release Vita-C Plus™",
    subtitle: "Vitamin C & Bioflavonoids · 180 Tablets",
    categories: ["immunity"],
    image: "assets/images/product-vita-c.jpg",
    price: 108.0,
    originalPrice: null,
    badge: "Daily Essential",
    badgeTone: "wine",
    rating: "4.9",
    reviews: "1.1k",
    description:
      "Naturally sourced vitamin C enhanced with citrus bioflavonoids and hesperidin in a gentle sustained-release tablet for all-day immune support.",
    highlights: [
      "180 tablets per bottle (long-lasting daily supply)",
      "Vitamin C with citrus bioflavonoids & hesperidin",
      "Sustained release delivery for steady absorption",
      "Supports immune defence, skin radiance, and recovery",
    ],
    promoNote: "Included in the Protein Pagi Set @ 5% Off.",
  },
  {
    id: "resv-softgel",
    name: "ResV® Softgel",
    subtitle: "Polyphenol Blend · 60 Softgels",
    categories: ["antioxidant", "bundles"],
    image: "assets/images/product-resv.jpg",
    price: 540.0,
    originalPrice: null,
    badge: "2nd Bottle 12% Off",
    badgeTone: "promo",
    rating: "4.8",
    reviews: "622",
    description:
      "A convenient botanical polyphenol softgel formulated for cellular wellness and general health maintenance in a busy daily routine.",
    highlights: [
      "60 easy-to-swallow softgels per bottle",
      "Traditionally used for general health maintenance",
      "Rich polyphenol blend with no refrigeration needed",
      "Travel-friendly dark protective bottle",
    ],
    promoNote: "Share Wellness Promo: 2nd bottle at 12% Off. T&C apply.",
  },
  {
    id: "vivix-beverage",
    name: "Vivix® Botanical Beverage",
    subtitle: "Muscadine Grape & Elderberry · 150 ml",
    categories: ["antioxidant", "bundles"],
    image: "assets/images/product-vivix.jpg",
    price: 503.0,
    originalPrice: null,
    badge: "2nd Bottle 12% Off",
    badgeTone: "promo",
    rating: "4.9",
    reviews: "856",
    description:
      "Signature liquid botanical beverage blending muscadine grape, elderberry, Japanese knotweed, and purple carrot to support vitality from within.",
    highlights: [
      "150 ml (5.1 fl. oz.) liquid botanical blend",
      "Muscadine grape, elderberry, Japanese knotweed & purple carrot",
      "Rich antioxidant support for everyday energy and glow",
      "Ideal for gifting health to parents and loved ones",
    ],
    promoNote: "Share Wellness Promo: 2nd bottle at 12% Off. T&C apply.",
  },
  {
    id: "prebiotic-probiotic",
    name: "Prebiotic + Probiotic Raspberry",
    subtitle: "Drink Premix · 30 Sachets",
    categories: ["gut", "bundles"],
    image: "assets/images/product-prebiotic.png",
    price: 158.0,
    originalPrice: null,
    badge: "Buy 1 at 12% Off",
    badgeTone: "promo",
    rating: "4.8",
    reviews: "518",
    description:
      "Refreshing raspberry fruit drink premix combining 10 billion CFUs of probiotic cultures with 3g prebiotic inulin fibre to support digestive comfort.",
    highlights: [
      "10 billion CFUs of probiotic cultures + 3g inulin per sachet",
      "Supports healthy intestinal function and daily regularity",
      "Refreshing natural raspberry fruit flavour (30 sachets)",
      "No added artificial flavours, sweeteners, or preservatives",
    ],
    promoNote: "Share Wellness Promo: Buy 1 at 12% Off (Best Before: 30 Mar 2027). T&C apply.",
  },
];

const CARE_DOCS = {
  shipping: {
    title: "Shipping & Delivery",
    paragraphs: [
      "All orders are packed securely and dispatched directly through official wellness fulfilment across Peninsular Malaysia, Sabah, and Sarawak.",
      "Standard delivery typically takes 2 to 4 working days for Peninsular Malaysia and 4 to 7 working days for East Malaysia, excluding weekends and public holidays.",
      "Message us on WhatsApp with your postcode to confirm exact postage rates or free-delivery thresholds for current promotions.",
    ],
  },
  authenticity: {
    title: "Authenticity & Quality Guarantee",
    paragraphs: [
      "Every canister, bottle, and sachet is 100% genuine, factory-sealed, and freshly sourced with clear batch and expiry dates.",
      "Promo items with specific best-before dates (such as the Prebiotic + Probiotic Raspberry Drink Premix, Best Before: 30 Mar 2027) are clearly noted before you confirm your order.",
    ],
  },
  howtoorder: {
    title: "How to Order via WhatsApp",
    paragraphs: [
      "1. Browse our wellness essentials or tap any category filter to find what suits your routine.",
      "2. Tap \"Order via WhatsApp\" on any product card. Send us the product name and quantity you want.",
      "3. Confirm stock, quantity, and your delivery address directly with us on WhatsApp, then complete payment via FPX, online transfer, Visa/Mastercard, or Touch 'n Go eWallet.",
    ],
  },
  faq: {
    title: "Frequently Asked Questions",
    paragraphs: [
      "Can I mix and match promos? Yes! Chat with us on WhatsApp and we will calculate the best bundle or 2nd-bottle 12% Off pricing for you.",
      "Do you offer product recommendations? Absolutely. Tell us your wellness goals (morning energy, immunity, gut comfort, or gifting) and we will suggest a simple routine.",
      "Are prices on the website final? We confirm your order total, discounts and any free gifts before payment.",
    ],
  },
};

/**
 * Product photos live in public/images/. Filenames are all lowercase with
 * hyphens and must match these paths exactly (hosting is case-sensitive).
 */
const IMAGES = {
  blueberryToast: "/images/blueberry-toast.png",
  butterToast: "/images/butter-toast.png",
  pinkDonut: "/images/pink-donut.png",
  pip: "/images/pip.png",
  purpleDragonfruit: "/images/purple-dragonfruit.png",
  redDragonfruit: "/images/red-dragonfruit.png",
  saltedEgg: "/images/salted-egg.png",
  tanghulu: "/images/tanghulu.png",
} as const;

/**
 * Checkout links. These are placeholders: replace each one with the real
 * Stripe Payment Link for that item. Nothing else needs to change.
 */
export const PAYMENT_LINKS = {
  bundle: "https://buy.stripe.com/REPLACE_BUNDLE_LINK",
  pinkDonut: "https://buy.stripe.com/REPLACE_PINK_DONUT_LINK",
  blueberryToast: "https://buy.stripe.com/REPLACE_BLUEBERRY_TOAST_LINK",
  butterToast: "https://buy.stripe.com/REPLACE_BUTTER_TOAST_LINK",
  saltedEgg: "https://buy.stripe.com/REPLACE_SALTED_EGG_LINK",
  redDragonfruit: "https://buy.stripe.com/REPLACE_RED_DRAGONFRUIT_LINK",
  purpleDragonfruit: "https://buy.stripe.com/REPLACE_PURPLE_DRAGONFRUIT_LINK",
  tanghulu: "https://buy.stripe.com/REPLACE_TANGHULU_LINK",
  pip: "https://buy.stripe.com/REPLACE_PIP_LINK",
} as const;

export const PRODUCT_LABEL = "Batch 1 Pre-order • Ships in 10–14 business days";

export const heroImage = IMAGES.pinkDonut;

export type Product = {
  id: string;
  title: string;
  price: string;
  priceNote?: string;
  note: string;
  image: string;
  paymentLink: string;
};

export const bundle = {
  title: "Batch 1 Cozy Trio Bundle",
  price: "$29.99",
  compareAt: "$36.97",
  badge: "Best Value • Pre-order",
  description:
    "Pick your favorite toast + a sweet or crunchy treat, and get a Pip pocket charm included. Ships in 10–14 business days.",
  images: [
    { src: IMAGES.butterToast, alt: "Butter Toast" },
    { src: IMAGES.tanghulu, alt: "Crunchy Tanghulu skewer" },
    { src: IMAGES.pip, alt: "Pip pocket charms" },
  ],
  paymentLink: PAYMENT_LINKS.bundle,
};

export const products: Product[] = [
  {
    id: "pink-donut",
    title: "Pink Frosting Donut (with Star & Bell Charm)",
    price: "$14.99",
    note: "Piped frosting texture with a tiny pink star & jingling bell bag charm.",
    image: IMAGES.pinkDonut,
    paymentLink: PAYMENT_LINKS.pinkDonut,
  },
  {
    id: "blueberry-toast",
    title: "Blueberry Cloud Toast",
    price: "$14.99",
    note: "Soft lavender-pink cream texture with whole blueberry details on dark cocoa toast.",
    image: IMAGES.blueberryToast,
    paymentLink: PAYMENT_LINKS.blueberryToast,
  },
  {
    id: "butter-toast",
    title: "Butter Toast",
    price: "$14.99",
    note: "Golden toasted edges with creamy butter, sesame & nori-style desk detail.",
    image: IMAGES.butterToast,
    paymentLink: PAYMENT_LINKS.butterToast,
  },
  {
    id: "salted-egg",
    title: "Salted Egg Yolk",
    price: "$14.99",
    note: "Satisfying surprise-inside vibe with glossy golden yolk texture.",
    image: IMAGES.saltedEgg,
    paymentLink: PAYMENT_LINKS.saltedEgg,
  },
  {
    id: "red-dragonfruit",
    title: "Crystal Dragon Fruit — Red",
    price: "$14.99",
    note: "Crystal-clear jelly feel with vibrant magenta-pink speckled core.",
    image: IMAGES.redDragonfruit,
    paymentLink: PAYMENT_LINKS.redDragonfruit,
  },
  {
    id: "purple-dragonfruit",
    title: "Crystal Dragon Fruit — Purple",
    price: "$14.99",
    note: "Crystal-clear jelly feel with dreamy purple speckled core.",
    image: IMAGES.purpleDragonfruit,
    paymentLink: PAYMENT_LINKS.purpleDragonfruit,
  },
  {
    id: "tanghulu",
    title: "Crunchy Tanghulu (3-Piece Skewer)",
    price: "$14.99",
    note: "Sugar-coated candied hawthorn look with ultra-satisfying tactile crunch.",
    image: IMAGES.tanghulu,
    paymentLink: PAYMENT_LINKS.tanghulu,
  },
  {
    id: "pip",
    title: "Pip — Pocket Worry-Eater Charm",
    price: "$6.99",
    priceNote: "Solo: $9.99",
    note: "Tiny clear jelly mascot made to clip onto your tote or keep on your desk.",
    image: IMAGES.pip,
    paymentLink: PAYMENT_LINKS.pip,
  },
];

export const faqs = [
  {
    q: "When will my pre-order ship?",
    a: "All Batch 1 pre-orders ship within 10–14 business days. Tracking information will be emailed to you as soon as your package leaves.",
  },
  {
    q: "What material are they made of?",
    a: "Soft, odorless, durable food-grade silicone and slow-rise materials crafted for satisfying daily squishing.",
  },
  {
    q: "Are they edible?",
    a: "They look fresh from the bakery, but they are strictly not edible! Keep away from young children and pets.",
  },
];

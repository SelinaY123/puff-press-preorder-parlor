import blueberryToast from "@/assets/blueberry-toast.png.asset.json";
import butterToast from "@/assets/butter-toast.png.asset.json";
import pinkDonut from "@/assets/pink-donut.png.asset.json";
import pip from "@/assets/pip.png.asset.json";
import purpleDragonfruit from "@/assets/purple-dragonfruit.png.asset.json";
import redDragonfruit from "@/assets/red-dragonfruit.png.asset.json";
import saltedEgg from "@/assets/salted-egg.png.asset.json";
import tanghulu from "@/assets/tanghulu.png.asset.json";

/**
 * Checkout links: the live Stripe Payment Link for each item. To change one,
 * replace its link here. Nothing else needs to change.
 */
export const PAYMENT_LINKS = {
  bundle: "https://buy.stripe.com/fZu28t65pddT1tRdvQ33W00",
  pinkDonut: "https://buy.stripe.com/4gM6oJ51la1H8Wj3Vg33W01",
  blueberryToast: "https://buy.stripe.com/cNidRb8dx3DjegD1N833W02",
  butterToast: "https://buy.stripe.com/14AfZjeBVb5LegD9fA33W03",
  saltedEgg: "https://buy.stripe.com/3cIaEZbpJ3DjfkH4Zk33W04",
  redDragonfruit: "https://buy.stripe.com/14A7sNbpJ6Pv8Wj4Zk33W05",
  purpleDragonfruit: "https://buy.stripe.com/6oU00l9hBfm1egDcrM33W06",
  tanghulu: "https://buy.stripe.com/8x2aEZ8dx3Dj3BZezU33W07",
  pip: "https://buy.stripe.com/9B6eVf8dxddTegD4Zk33W08",
} as const;

export const PRODUCT_LABEL = "Batch 1 Pre-order • Ships in 10–14 business days";

export const heroImage = pinkDonut.url;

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
    { src: butterToast.url, alt: "Butter Toast" },
    { src: tanghulu.url, alt: "Crunchy Tanghulu skewer" },
    { src: pip.url, alt: "Pip pocket charms" },
  ],
  paymentLink: PAYMENT_LINKS.bundle,
};

export const products: Product[] = [
  {
    id: "pink-donut",
    title: "Pink Frosting Donut (with Star & Bell Charm)",
    price: "$14.99",
    note: "Piped frosting texture with a tiny pink star & jingling bell bag charm.",
    image: pinkDonut.url,
    paymentLink: PAYMENT_LINKS.pinkDonut,
  },
  {
    id: "blueberry-toast",
    title: "Blueberry Cloud Toast",
    price: "$14.99",
    note: "Soft lavender-pink cream texture with whole blueberry details on dark cocoa toast.",
    image: blueberryToast.url,
    paymentLink: PAYMENT_LINKS.blueberryToast,
  },
  {
    id: "butter-toast",
    title: "Butter Toast",
    price: "$14.99",
    note: "Golden toasted edges with creamy butter, sesame & nori-style desk detail.",
    image: butterToast.url,
    paymentLink: PAYMENT_LINKS.butterToast,
  },
  {
    id: "salted-egg",
    title: "Salted Egg Yolk",
    price: "$14.99",
    note: "Satisfying surprise-inside vibe with glossy golden yolk texture.",
    image: saltedEgg.url,
    paymentLink: PAYMENT_LINKS.saltedEgg,
  },
  {
    id: "red-dragonfruit",
    title: "Crystal Dragon Fruit — Red",
    price: "$14.99",
    note: "Crystal-clear jelly feel with vibrant magenta-pink speckled core.",
    image: redDragonfruit.url,
    paymentLink: PAYMENT_LINKS.redDragonfruit,
  },
  {
    id: "purple-dragonfruit",
    title: "Crystal Dragon Fruit — Purple",
    price: "$14.99",
    note: "Crystal-clear jelly feel with dreamy purple speckled core.",
    image: purpleDragonfruit.url,
    paymentLink: PAYMENT_LINKS.purpleDragonfruit,
  },
  {
    id: "tanghulu",
    title: "Crunchy Tanghulu (3-Piece Skewer)",
    price: "$14.99",
    note: "Sugar-coated candied hawthorn look with ultra-satisfying tactile crunch.",
    image: tanghulu.url,
    paymentLink: PAYMENT_LINKS.tanghulu,
  },
  {
    id: "pip",
    title: "Pip — Pocket Worry-Eater Charm",
    price: "$6.99",
    priceNote: "Solo: $9.99",
    note: "Tiny clear jelly mascot made to clip onto your tote or keep on your desk.",
    image: pip.url,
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

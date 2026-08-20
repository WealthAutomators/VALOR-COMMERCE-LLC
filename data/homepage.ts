import { Feature, HeroSlide, PromoBanner } from "@/types";

export const heroSlides: HeroSlide[] = [
  {
    id: "1",
    image: "/hero/hero-1.jpg",
    headline: "MADE FOR\nTHE WAY YOU LIVE.",
    description:
      "Thoughtfully selected products for the spaces, routines and moments that matter.",
    ctaText: "Explore the Collection",
    ctaLink: "/shop",
    secondaryCtaText: "Discover New Arrivals",
    secondaryCtaLink: "/new-arrivals",
  },
];

export const features: Feature[] = [
  {
    id: "1",
    icon: "truck",
    title: "Thoughtful Shipping",
    description: "Free shipping on orders over $75. Delivered in 3–5 business days.",
  },
  {
    id: "2",
    icon: "shield",
    title: "Secure Checkout",
    description: "Your payment information is protected with industry-standard encryption.",
  },
  {
    id: "3",
    icon: "rotate",
    title: "Easy Returns",
    description: "Hassle-free 30-day returns on most items. We make it simple.",
  },
  {
    id: "4",
    icon: "headphones",
    title: "Customer Care",
    description: "Our team is available Mon–Fri to help with orders and questions.",
  },
  {
    id: "5",
    icon: "star",
    title: "Curated Quality",
    description: "Every product is carefully selected for usefulness, beauty, and value.",
  },
];

export const curatedCategories = [
  {
    id: "home",
    name: "Home",
    href: "/categories/home-kitchen",
    image: "/categories/home-kitchen.jpg",
    size: "landscape" as const,
  },
  {
    id: "technology",
    name: "Technology",
    href: "/categories/electronics",
    image: "/categories/electronics.jpg",
    size: "portrait" as const,
  },
  {
    id: "kitchen",
    name: "Kitchen",
    href: "/categories/home-kitchen",
    image: "/banners/featured.jpg",
    size: "small" as const,
  },
  {
    id: "beauty",
    name: "Beauty",
    href: "/categories/beauty",
    image: "/categories/beauty.jpg",
    size: "small" as const,
  },
  {
    id: "workspace",
    name: "Workspace",
    href: "/categories/office-supplies",
    image: "/categories/office-supplies.jpg",
    size: "landscape" as const,
  },
  {
    id: "family",
    name: "Family",
    href: "/categories/baby-products",
    image: "/categories/baby-products.jpg",
    size: "portrait" as const,
  },
  {
    id: "outdoor",
    name: "Outdoor",
    href: "/categories/sports-outdoors",
    image: "/categories/sports-outdoors.jpg",
    size: "small" as const,
  },
  {
    id: "travel",
    name: "Travel",
    href: "/categories/travel",
    image: "/categories/travel.jpg",
    size: "small" as const,
  },
];

export const featuredStory = {
  label: "Featured Story",
  title: "THE LITTLE THINGS\nMAKE THE DIFFERENCE.",
  description:
    "Discover thoughtful products designed to make everyday routines simpler, better and more enjoyable.",
  ctaText: "Explore the Edit",
  ctaLink: "/shop",
  image: "/banners/featured.jpg",
};

export const valorEditCollections = [
  {
    id: "slow-mornings",
    title: "Slow Mornings",
    description: "Quiet rituals for the first hours of the day.",
    image: "/banners/edit-slow-mornings.jpg",
    href: "/categories/home-kitchen",
  },
  {
    id: "better-workdays",
    title: "Better Workdays",
    description: "Tools that make focus feel effortless.",
    image: "/banners/edit-workdays.jpg",
    href: "/categories/office-supplies",
  },
  {
    id: "home-comforts",
    title: "Home Comforts",
    description: "Soft textures and warm atmospheres.",
    image: "/banners/edit-home-comforts.jpg",
    href: "/categories/home-kitchen",
  },
  {
    id: "weekend-essentials",
    title: "Weekend Essentials",
    description: "Ready for escapes both near and far.",
    image: "/banners/edit-weekend.jpg",
    href: "/categories/travel",
  },
  {
    id: "everyday-upgrades",
    title: "Everyday Upgrades",
    description: "Small improvements with lasting impact.",
    image: "/banners/edit-upgrades.jpg",
    href: "/shop",
  },
];

export const homepageNewArrivalSlugs = [
  "linen-table-runner",
  "ceramic-wireless-charger",
  "clay-face-mask-duo",
  "packing-cube-set",
  "cork-desk-organizer",
  "weighted-sleep-mask",
] as const;

export const homepageFeaturedSlugs = [
  "cast-iron-skillet",
  "ceramic-table-lamp",
  "woven-crossbody-bag",
  "insulated-hiking-bottle",
  "marble-soap-dispenser",
  "electric-kettle",
  "linen-pinboard",
  "herbal-bath-soak-set",
] as const;

export const homepageBestsellerSlugs = [
  "bath-towel-set",
  "yoga-mat",
  "dog-bed",
  "ceramic-wireless-charger",
  "cast-iron-skillet",
  "packing-cube-set",
] as const;

export const homepageDealsSlugs = [
  "electric-kettle",
  "bath-towel-set",
  "dog-bed",
  "cashmere-blend-scarf",
  "portable-power-bank-slim",
  "modular-shelf-baskets",
] as const;

export const dealsEndTime = new Date(Date.now() + 1000 * 60 * 60 * 18).toISOString();

export const promotionalBanner: PromoBanner = {
  id: "1",
  title: "ELEVATE THE EVERYDAY.",
  description: "Beautifully considered finds for home, work and everything in between.",
  buttonText: "Shop Everything",
  buttonLink: "/shop",
  image: "/banners/promo-1.jpg",
};

export const aboutSection = {
  title: "A BETTER WAY TO DISCOVER.",
  description:
    "Valor Commerce brings together useful, beautiful and unexpected products from across everyday life, giving customers a simpler way to discover something they'll genuinely enjoy.",
  checklist: [
    "Curated selection across everyday categories",
    "Thoughtful products with lasting value",
    "Reliable shipping nationwide",
    "Dedicated customer care team",
  ],
  buttonText: "Discover Valor Commerce",
  buttonLink: "/about",
  image: "/banners/about.jpg",
};

export const featuredCollection = {
  title: "The Collection",
  description: "A magazine-style selection of pieces worth living with.",
  bannerImage: "/banners/featured.jpg",
  categorySlug: "home-kitchen",
};

export const bestSellerTabs = [
  { label: "All", slug: "all" },
  { label: "Home", slug: "home-kitchen" },
  { label: "Beauty", slug: "beauty" },
  { label: "Travel", slug: "travel" },
  { label: "Outdoor", slug: "sports-outdoors" },
];

export const newsletter = {
  title: "KEEP DISCOVERING.",
  description: "New arrivals, thoughtful finds and exclusive offers, delivered occasionally.",
  placeholder: "Enter your email",
  buttonText: "Subscribe",
};

export const sortOptions = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
];

export const announcementMessage = "Curated finds for everyday living.";

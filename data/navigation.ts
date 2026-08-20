import { NavLink } from "@/types";
import { categories } from "./categories";

export const navigationLinks: NavLink[] = [
  { label: "Shop", href: "/shop" },
  {
    label: "Collections",
    href: "/categories",
    children: categories.slice(0, 8).map((c) => ({
      label: c.name,
      href: `/categories/${c.slug}`,
    })),
  },
  { label: "New Arrivals", href: "/new-arrivals" },
];

export const categoryNavLinks: NavLink[] = [
  { label: "Home", href: "/categories/home-kitchen" },
  { label: "Tech", href: "/categories/electronics" },
  { label: "Kitchen", href: "/categories/home-kitchen" },
  { label: "Beauty", href: "/categories/beauty" },
  { label: "Workspace", href: "/categories/office-supplies" },
  { label: "Family", href: "/categories/baby-products" },
  { label: "Outdoor", href: "/categories/sports-outdoors" },
  {
    label: "More",
    href: "/categories",
    children: [
      { label: "Travel", href: "/categories/travel" },
      { label: "Storage", href: "/categories/storage" },
      { label: "Lighting", href: "/categories/lighting" },
      { label: "Pet Supplies", href: "/categories/pet-supplies" },
      { label: "Health & Wellness", href: "/categories/health-wellness" },
      { label: "Toys & Games", href: "/categories/toys-games" },
      { label: "All Categories", href: "/categories" },
    ],
  },
];

export const footerLinks = {
  shop: [
    { label: "All Products", href: "/shop" },
    { label: "New Arrivals", href: "/new-arrivals" },
    { label: "Best Sellers", href: "/best-sellers" },
    { label: "Sale", href: "/shop?sale=true" },
  ],
  collections: [
    { label: "Slow Mornings", href: "/shop?search=morning" },
    { label: "Better Workdays", href: "/categories/office-supplies" },
    { label: "Home Comforts", href: "/categories/home-kitchen" },
    { label: "Weekend Essentials", href: "/categories/travel" },
    { label: "Everyday Upgrades", href: "/shop" },
  ],
  customerCare: [
    { label: "Track Order", href: "/track-order" },
    { label: "Returns", href: "/returns" },
    { label: "Shipping Policy", href: "/shipping" },
    { label: "FAQs", href: "/faq" },
    { label: "Support", href: "/contact" },
  ],
  policies: [
    { label: "Privacy Policy", href: "/privacy" },
    { label: "Terms & Conditions", href: "/terms" },
    { label: "Refund Policy", href: "/refund" },
  ],
  company: [
    { label: "About Us", href: "/about" },
    { label: "Contact Us", href: "/contact" },
    { label: "Careers", href: "/contact" },
  ],
};

export const paymentMethods = [
  { name: "Visa", icon: "/payments/visa.svg" },
  { name: "Mastercard", icon: "/payments/mastercard.svg" },
  { name: "Amex", icon: "/payments/amex.svg" },
  { name: "PayPal", icon: "/payments/paypal.svg" },
  { name: "Apple Pay", icon: "/payments/apple-pay.svg" },
];

/**
 * SINGLE SOURCE OF TRUTH for all client-specific data.
 * Every component imports from here — never hardcode the business name,
 * email, service area, social links, or repeated structural copy elsewhere.
 *
 * To re-skin for a new client: change the values here, swap the images in
 * public/images/, update page copy, and adjust the theme in globals.css.
 *
 * NOTE: This is a portfolio site for a wedding photographer. Unlike a local
 * trade business, there is no phone number, street address, license, or set
 * opening hours in the source design — inquiries are email/form driven.
 * Those fields are intentionally omitted (see extraction/site-spec.md → Open
 * Questions). Do not invent them.
 */
export const siteConfig = {
  businessName: "Elara Photo",
  legalName: "Elara Wedding Photography",
  tagline: "Wedding photography for couples who'd rather feel it than pose for it.",
  taglineShort: "Fine Art Documentation for the Modern Romantic.",
  trade: "Wedding Photography",
  photographer: {
    name: "Elara Vance",
    role: "Founder / Lead Photographer",
  },

  // Contact — inquiry/email driven (no phone in the design)
  email: "studio@elaraphoto.com",
  emailHref: "mailto:studio@elaraphoto.com",
  phone: "", // not provided in the design
  phoneHref: "",

  // Location / reach (no street address — portfolio photographer, by appointment)
  serviceArea: "Available Worldwide",
  locationNote: "Based in Paris & NYC",

  bookingStatus: "Now Booking 2025/2026",
  responseTime: "I reply to every inquiry within 48 hours.",

  // Trust signals present in the design (no numeric stat strip exists — none invented)
  commitment:
    "We take a limited number of commissions each year to ensure every couple receives our full creative focus.",

  primaryDomain: process.env.NEXT_PUBLIC_PRIMARY_DOMAIN || "https://elaraphoto.com",
  googleReviewLink: process.env.NEXT_PUBLIC_GOOGLE_REVIEW_LINK || "#",

  social: {
    instagram: "#",
    pinterest: "#",
  },

  // Primary navigation (left of the centered wordmark)
  nav: [
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Investment", href: "/investment" },
    { label: "Journal", href: "/journal" },
  ],

  // Footer link columns (from the Stitch footers)
  footerExplore: [
    { label: "Portfolio", href: "/portfolio" },
    { label: "About", href: "/about" },
    { label: "Investment", href: "/investment" },
  ],
  footerMore: [
    { label: "Journal", href: "/journal" },
    { label: "Contact", href: "/inquire" },
    { label: "Privacy", href: "/privacy" },
  ],

  copyrightYear: 2024,
} as const;

export type SiteConfig = typeof siteConfig;

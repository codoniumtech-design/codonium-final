export const SITE_URL = "https://codonium.in";
export const PHONE_E164 = "+917052449722";
export const PHONE_DISPLAY = "+91 70524 49722";
export const EMAIL = "business@codonium.in";
export const ADDRESS_LINE = "19/89, Sector 19, Indira Nagar, Lucknow, Uttar Pradesh";

// Empty string means "same origin, relative path" (used in production behind
// the nginx reverse proxy). Falls back to a local backend only when the env
// var is completely unset, e.g. during local `next dev` without .env.local.
const rawApiUrl = process.env.NEXT_PUBLIC_API_URL;
export const API_URL =
  rawApiUrl !== undefined ? rawApiUrl.replace(/\/$/, "") : "http://localhost:4877";

// Next.js does NOT merge openGraph/twitter objects between layout and page —
// a page that sets its own `openGraph` fully replaces the layout's, so the
// image has to be repeated on every page. Spread this into each page's
// openGraph object to keep it consistent everywhere.
export function ogDefaults() {
  return {
    siteName: "Codonium",
    locale: "en_IN",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Codonium — Website Development, SEO and AI Automation in Lucknow",
      },
    ],
  };
}

export type Service = {
  slug: string;
  nav: string;
  h1: string;
  title: string;
  description: string;
  hook: string;
  cardSummary: string;
  bullets: string[];
  keywords: string[];
};

export const HOME_KEYWORDS = [
  "website development Lucknow",
  "web design company Lucknow",
  "SEO services Lucknow",
  "AI automation Lucknow",
  "small business website India",
  "affordable website developer Lucknow",
];

export const BOOK_KEYWORDS = [
  "free website consultation Lucknow",
  "book a meeting Codonium",
  "website development quote Lucknow",
  "contact web developer Lucknow",
];

export const services: Service[] = [
  {
    slug: "website-development",
    nav: "Website Development",
    h1: "Website Development in Lucknow",
    title: "Website Development Company in Lucknow | Codonium",
    description:
      "Fast, mobile-friendly business websites for shops, clinics, gyms and local businesses in Lucknow. Free consultation.",
    hook: "A clear, fast website that helps customers find you, trust you and contact you.",
    cardSummary:
      "A clear, fast website that helps customers find you, trust you and contact you.",
    bullets: [
      "Business websites and landing pages",
      "E-commerce stores with online payments",
      "Booking and enquiry forms, WhatsApp and call buttons",
      "Mobile-first design with basic SEO included",
      "Custom web apps and admin panels",
    ],
    keywords: [
      "website development company Lucknow",
      "business website design Lucknow",
      "ecommerce website development Lucknow",
      "mobile friendly website design",
      "landing page design Lucknow",
    ],
  },
  {
    slug: "seo-services",
    nav: "SEO Services",
    h1: "SEO Services in Lucknow",
    title: "SEO Services in Lucknow for Local Businesses | Codonium",
    description:
      "Local SEO in Lucknow: Google Business Profile, on-page fixes, speed and content so nearby customers can find you.",
    hook: "Help nearby customers find you on Google Search and Maps.",
    cardSummary: "Help nearby customers find you on Google Search and Maps.",
    bullets: [
      "Google Business Profile setup and optimisation",
      "On-page SEO: titles, headings, content, schema",
      "Speed and mobile fixes",
      "Local listings with consistent name, address and phone",
      "Monthly report in plain language",
    ],
    keywords: [
      "SEO services Lucknow",
      "local SEO company Lucknow",
      "Google Business Profile optimisation",
      "on-page SEO services India",
      "small business SEO Lucknow",
    ],
  },
  {
    slug: "website-maintenance",
    nav: "Website Maintenance",
    h1: "Website Maintenance in Lucknow",
    title: "Website Maintenance Services in Lucknow | Codonium",
    description:
      "Website updates, backups, security patches and bug fixes for businesses in Lucknow.",
    hook: "Keep your website updated, backed up and working, without hiring a full-time developer.",
    cardSummary:
      "Keep your website updated, backed up and working, without hiring a full-time developer.",
    bullets: [
      "Content and image updates",
      "Backups and security updates",
      "Bug fixes and uptime checks",
      "Domain, hosting and business email help",
    ],
    keywords: [
      "website maintenance services Lucknow",
      "website support and updates India",
      "website security updates",
      "hosting and domain support Lucknow",
    ],
  },
  {
    slug: "ai-automation",
    nav: "AI Automation",
    h1: "AI Automation in Lucknow",
    title: "AI Automation and Chatbot Services in Lucknow | Codonium",
    description:
      "AI chatbots, WhatsApp automation and workflow automation for small businesses in Lucknow.",
    hook: "Cut repetitive work: answer common questions, collect leads and send reminders automatically.",
    cardSummary:
      "Cut repetitive work: answer common questions, collect leads and send reminders automatically.",
    bullets: [
      "Website and WhatsApp chatbots",
      "Appointment reminders and follow-ups",
      "Lead capture into a sheet or CRM",
      "Custom software and workflow automation",
    ],
    keywords: [
      "AI automation services Lucknow",
      "WhatsApp chatbot for business India",
      "AI chatbot development Lucknow",
      "workflow automation for small business",
    ],
  },
];

export const howWeWork = [
  "Free call to understand your business",
  "Written quote and timeline",
  "You review a preview and suggest changes",
  "Launch and support",
];

export const faqs = [
  {
    q: "How much does a website cost?",
    a: "It depends on the pages and features you need. We discuss your requirement in a free call and share a written quote before any work starts.",
  },
  {
    q: "Do you take an advance?",
    a: "We charge no upfront fee to discuss your requirement. Payment terms are written in the quote.",
  },
  {
    q: "How long does it take?",
    a: "A simple business website usually takes one to two weeks after we receive your content.",
  },
  {
    q: "Can you guarantee a first rank on Google?",
    a: "No honest company can. We fix the things that affect ranking and show you the progress.",
  },
];

export const navLinks = [
  ...services.map((s) => ({ href: `/${s.slug}/`, label: s.nav })),
  { href: "/book/", label: "Contact" },
];

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "Codonium",
    url: `${SITE_URL}/`,
    telephone: PHONE_E164,
    email: EMAIL,
    address: {
      "@type": "PostalAddress",
      streetAddress: "19/89, Sector 19, Indira Nagar",
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    areaServed: "Lucknow",
    knowsAbout: [
      "Website Development",
      "SEO Services",
      "Website Maintenance",
      "AI Automation",
    ],
  };
}

export function faqJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };
}

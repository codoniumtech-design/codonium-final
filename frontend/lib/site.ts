export const SITE_URL = "https://codonium.in";
export const PHONE_E164 = "+917052449722";
export const PHONE_DISPLAY = "+91 70524 49722";
export const EMAIL = "business@codonium.in";
export const ADDRESS_LINE = "19/89, Sector 19, Indira Nagar, Lucknow - 226016, Uttar Pradesh, India";
export const POSTAL_CODE = "226016";

// Real, working link now; Instagram/LinkedIn are filled in once real handles
// exist — see components/SocialIcons.tsx, which renders them as disabled
// when null instead of guessing a URL.
export const SOCIAL_LINKS = {
  whatsapp: `https://wa.me/${PHONE_E164.replace("+", "")}`,
  instagram: null as string | null,
  linkedin: null as string | null,
};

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

export type IconName =
  | "website"
  | "seo"
  | "maintenance"
  | "automation"
  | "social"
  | "call"
  | "quote"
  | "preview"
  | "launch"
  | "invoice"
  | "agreement"
  | "support"
  | "shield";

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
  icon: IconName;
};

export const HOME_KEYWORDS = [
  "website development Lucknow",
  "web design company Lucknow",
  "SEO services Lucknow",
  "AI automation Lucknow",
  "social media management Lucknow",
  "small business website India",
  "affordable website developer Lucknow",
];

export const BOOK_KEYWORDS = [
  "free website consultation Lucknow",
  "book a meeting Codonium",
  "website development quote Lucknow",
  "contact web developer Lucknow",
];

export const SERVICES_KEYWORDS = [
  "web development services Lucknow",
  "digital agency Lucknow",
  "website SEO maintenance automation Lucknow",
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
    icon: "website",
    bullets: [
      "Business websites and landing pages",
      "E-commerce stores with online payments",
      "Custom web apps, built with current, well-supported technology",
      "Cloud-based deployment — fast, secure hosting that scales with you",
      "Booking and enquiry forms, WhatsApp and call buttons",
      "Mobile-first design with basic SEO included",
    ],
    keywords: [
      "website development company Lucknow",
      "business website design Lucknow",
      "ecommerce website development Lucknow",
      "mobile friendly website design",
      "cloud based website deployment",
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
    icon: "seo",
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
    icon: "maintenance",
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
    icon: "automation",
    bullets: [
      "Website and WhatsApp chatbots",
      "WhatsApp automation for orders, enquiries and reminders",
      "Workflow automation connecting your everyday business tools",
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
  {
    slug: "social-media-management",
    nav: "Social Media Management",
    h1: "Social Media Management in Lucknow",
    title: "Social Media Management Services in Lucknow | Codonium",
    description:
      "Instagram and Facebook page setup, content calendars and regular posting for small businesses in Lucknow.",
    hook: "A steady, professional presence on the platforms your customers already use.",
    cardSummary:
      "A steady, professional presence on the platforms your customers already use.",
    icon: "social",
    bullets: [
      "Instagram and Facebook page setup and branding",
      "Monthly content calendar and regular posting",
      "Simple graphics and captions for your posts",
      "Linked to your website and WhatsApp for enquiries",
      "Monthly summary in plain language",
    ],
    keywords: [
      "social media management Lucknow",
      "Instagram management for business India",
      "Facebook page management Lucknow",
      "social media marketing small business",
    ],
  },
];

export const howWeWork: { title: string; icon: IconName }[] = [
  { title: "Free call to understand your business", icon: "call" },
  { title: "Written quote and timeline", icon: "quote" },
  { title: "You review a preview and suggest changes", icon: "preview" },
  { title: "Launch and support", icon: "launch" },
];

export const ourPromise: { title: string; detail: string; icon: IconName }[] = [
  {
    title: "Zero upfront fees",
    detail: "We get paid as work is delivered, in stages — not before it.",
    icon: "invoice",
  },
  {
    title: "Your choice of meeting",
    detail: "Physical at our Lucknow office or a virtual call — whichever works for you.",
    icon: "call",
  },
  {
    title: "A proper bill, every time",
    detail: "Every payment comes with a clear, proper invoice.",
    icon: "invoice",
  },
  {
    title: "A signed agreement",
    detail: "Scope, timeline and cost are put in writing before work starts.",
    icon: "agreement",
  },
  {
    title: "24x7 customer support",
    detail: "If something breaks, you can reach us any time, any day.",
    icon: "support",
  },
  {
    title: "1 year free service",
    detail: "Whatever we build for you comes with a year of free support and fixes.",
    icon: "shield",
  },
];

export const taglines = [
  "Clear pricing. No hidden costs.",
  "Budget-friendly, without cutting corners.",
  "Zero upfront — you pay as we deliver.",
  "100% transparent, straightforward conversations.",
];

export const aboutUs = {
  heading: "About Codonium",
  paragraphs: [
    "Codonium is a small, Lucknow-based team building websites, SEO, automation and social media presence for local businesses.",
    "No account managers, no middlemen — you talk directly to the person building your website, from the first call to launch and beyond.",
  ],
};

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
  { href: "/", label: "Home" },
  { href: "/services/", label: "Services" },
  { href: "/blog/", label: "Blogs" },
  { href: "/book/", label: "Contact Us" },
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
      postalCode: POSTAL_CODE,
      addressCountry: "IN",
    },
    areaServed: "Lucknow",
    knowsAbout: [
      "Website Development",
      "SEO Services",
      "Website Maintenance",
      "AI Automation",
      "Social Media Management",
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "18:00",
        closes: "21:00",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "10:00",
        closes: "19:00",
      },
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

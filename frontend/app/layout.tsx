import type { Metadata } from "next";
import { Geist } from "next/font/google";
import Script from "next/script";
import { GoogleAnalytics } from "@next/third-parties/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Loader from "@/components/Loader";
import { SITE_URL, organizationJsonLd } from "@/lib/site";

// Set NEXT_PUBLIC_GA_ID (in .env.local / .env.docker) once a real GA4
// Measurement ID exists — analytics stays off until then, no placeholder ID
// shipped to production.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Codonium | Website Development, SEO and AI Automation in Lucknow",
    template: "%s",
  },
  icons: {
    icon: "/favicon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },
  openGraph: {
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
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-image.png"],
  },
};

const INTRO_SCRIPT = `try{if(!sessionStorage.i&&!matchMedia("(prefers-reduced-motion: reduce)").matches){document.documentElement.classList.add("intro");sessionStorage.i=1}}catch(e){}`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${geistSans.variable} antialiased`}>
      <body className="flex min-h-screen flex-col font-sans text-ink">
        <Script id="intro-check" strategy="beforeInteractive">
          {INTRO_SCRIPT}
        </Script>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <Loader />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        {GA_ID && <GoogleAnalytics gaId={GA_ID} />}
      </body>
    </html>
  );
}

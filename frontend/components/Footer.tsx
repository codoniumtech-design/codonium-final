import Image from "next/image";
import { ADDRESS_LINE, EMAIL, PHONE_DISPLAY, PHONE_E164, navLinks } from "@/lib/site";
import NewsletterForm from "./NewsletterForm";

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-24 bg-navy text-white">
      <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 md:grid-cols-[1.2fr_1fr_1fr]">
        <div>
          <Image
            src="/logo-white.svg"
            alt="Codonium"
            width={150}
            height={31}
            className="mb-4"
          />
          <address className="not-italic text-sm leading-relaxed text-white/70">
            {ADDRESS_LINE}
            <br />
            <a href={`tel:${PHONE_E164}`} className="hover:text-gold">
              {PHONE_DISPLAY}
            </a>{" "}
            ·{" "}
            <a href={`mailto:${EMAIL}`} className="hover:text-gold">
              {EMAIL}
            </a>
          </address>
        </div>

        <nav aria-label="Footer">
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white/50">
            Services
          </h2>
          <ul className="space-y-2 text-sm">
            {navLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} className="text-white/80 hover:text-gold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="mb-3 text-sm font-semibold uppercase tracking-wide text-white/50">
            Stay updated
          </h2>
          <p className="mb-3 text-sm text-white/70">
            Occasional notes on local SEO and running a small business site. No spam.
          </p>
          <NewsletterForm />
        </div>
      </div>

      <div className="border-t border-white/10 py-5">
        <p className="mx-auto max-w-5xl px-5 text-xs text-white/50">
          © {year} Codonium. All rights reserved.
        </p>
      </div>
    </footer>
  );
}

import Hero from "@/components/Hero";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icon";
import type { Service } from "@/lib/site";

export default function ServicePageBody({ service }: { service: Service }) {
  return (
    <>
      <Hero heading={service.h1} compact>
        {service.hook}
      </Hero>

      <section className="mx-auto max-w-3xl px-5 py-20">
        <Reveal>
          <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-navy/5 text-navy">
            <Icon name={service.icon} className="h-7 w-7" />
          </div>
          <h2 className="text-2xl font-semibold text-navy">What you get</h2>
        </Reveal>
        <Reveal>
          <ul className="mt-6 space-y-3">
            {service.bullets.map((b) => (
              <li key={b} className="flex gap-3 text-sm leading-relaxed text-ink/80">
                <span aria-hidden="true" className="mt-1 text-gold">
                  ●
                </span>
                {b}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal>
          <div className="mt-14 rounded-xl border border-hairline bg-mist p-8">
            <h2 className="text-xl font-semibold text-navy">Next step</h2>
            <p className="mt-2 text-sm leading-relaxed text-ink/70">
              Tell us about your business. We will suggest what you actually need.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="/book/"
                className="rounded-md bg-gold px-5 py-3 text-sm font-semibold text-ink transition-transform hover:-translate-y-0.5"
              >
                Book a free meeting
              </a>
              <a
                href="tel:+917052449722"
                className="rounded-md border border-navy/30 px-5 py-3 text-sm font-semibold text-navy transition-colors hover:bg-navy/5"
              >
                Call +91 70524 49722
              </a>
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}

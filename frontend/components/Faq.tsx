import { faqs } from "@/lib/site";
import Reveal from "./Reveal";

export default function Faq() {
  return (
    <div className="divide-y divide-hairline">
      {faqs.map((f, i) => (
        <Reveal key={f.q}>
          <details className="group py-4" {...(i === 0 ? { open: true } : {})}>
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-navy marker:content-none">
              {f.q}
              <span
                aria-hidden="true"
                className="shrink-0 text-xl font-normal text-gold transition-transform group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-3 text-sm leading-relaxed text-ink/70">{f.a}</p>
          </details>
        </Reveal>
      ))}
    </div>
  );
}

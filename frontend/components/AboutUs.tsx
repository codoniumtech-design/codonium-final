import { aboutUs } from "@/lib/site";
import Reveal from "./Reveal";

export default function AboutUs() {
  return (
    <section className="mx-auto max-w-5xl px-5 py-20">
      <Reveal>
        <h2 className="text-2xl font-semibold text-navy">{aboutUs.heading}</h2>
        <div className="mt-4 max-w-2xl space-y-4">
          {aboutUs.paragraphs.map((p) => (
            <p key={p} className="text-sm leading-relaxed text-ink/75 md:text-base">
              {p}
            </p>
          ))}
        </div>
      </Reveal>
    </section>
  );
}

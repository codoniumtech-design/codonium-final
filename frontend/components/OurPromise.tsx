import { ourPromise } from "@/lib/site";
import Icon from "./Icon";
import Reveal from "./Reveal";

export default function OurPromise() {
  return (
    <section className="bg-navy py-20 text-white">
      <div className="mx-auto max-w-5xl px-5">
        <Reveal>
          <h2 className="text-2xl font-semibold">Our promise to you</h2>
          <p className="mt-2 max-w-xl text-sm leading-relaxed text-white/70">
            Budget-friendly work, with nothing hidden.
          </p>
        </Reveal>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {ourPromise.map((item) => (
            <Reveal key={item.title}>
              <div className="flex h-full gap-4 rounded-xl border border-white/10 bg-white/5 p-5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-gold/15 text-gold">
                  <Icon name={item.icon} className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-semibold">{item.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{item.detail}</p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

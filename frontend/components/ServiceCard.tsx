import Link from "next/link";
import type { Service } from "@/lib/site";
import Icon from "./Icon";

export default function ServiceCard({ service }: { service: Service }) {
  return (
    <div className="group relative flex h-full flex-col rounded-xl border border-hairline p-6 transition-all duration-300 hover:-translate-y-1 hover:border-navy/15 hover:shadow-[0_16px_32px_-16px_rgba(15,37,69,0.25)]">
      <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-lg bg-navy/5 text-navy">
        <Icon name={service.icon} />
      </div>
      <h3 className="text-lg font-semibold text-navy">
        <Link href={`/${service.slug}/`} className="after:absolute after:inset-0">
          {service.nav}
        </Link>
      </h3>
      <p className="mt-2 flex-1 text-sm leading-relaxed text-ink/70">{service.cardSummary}</p>
      <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-navy">
        Learn more
        <span aria-hidden="true" className="transition-transform group-hover:translate-x-0.5">
          →
        </span>
      </span>
    </div>
  );
}

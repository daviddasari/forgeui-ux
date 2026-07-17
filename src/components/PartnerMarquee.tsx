"use client";

import { PARTNERS } from "@/lib/data";

export function PartnerMarquee() {
  return (
    <section className="py-11 overflow-hidden" aria-label="Partner companies">
      <div className="max-w-[1180px] mx-auto px-8 mb-5">
        <p className="font-mono text-xs uppercase tracking-wider text-ink-soft">
          In collaboration with
        </p>
      </div>
      <div className="flex animate-marquee gap-16 w-max">
        {[...PARTNERS, ...PARTNERS].map((partner, i) => (
          <span
            key={`${partner}-${i}`}
            className="font-heading text-xl text-ink-soft/60 whitespace-nowrap select-none"
          >
            {partner}
          </span>
        ))}
      </div>
    </section>
  );
}

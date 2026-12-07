import React from "react";
import { Link } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import PageHeader from "@/components/shared/PageHeader";
import CTABand from "@/components/shared/CTABand";
import Reveal from "@/components/shared/Reveal";

const Bullets = ({ items }) => (
  <ul className="flex flex-col gap-3">
    {items.map((p) => (
      <li key={p} className="text-[16px] text-ink flex gap-3 items-start">
        <span className="flex-shrink-0 w-1.5 h-1.5 mt-2.5 bg-[#9a8200] rounded-[1px]" />
        {p}
      </li>
    ))}
  </ul>
);

export default function ServicePage({ page }) {
  return (
    <div>
      <PageHeader eyebrow={page.eyebrow} title={page.title} subtitle={page.intro} />

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-6 md:px-7 grid md:grid-cols-2 gap-12 md:gap-16">
          <Reveal>
            <Link to="/services" className="inline-flex items-center gap-2 text-sm font-semibold text-gold-deep mb-8">
              <ArrowLeft size={16} /> All services
            </Link>
            <h2 className="text-navy font-bold text-2xl mb-5">How the service works</h2>
            <p className="text-ink-soft text-[16px] leading-relaxed">{page.how}</p>
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-navy font-bold text-2xl mb-5 md:mt-[52px]">What&apos;s included</h2>
            <Bullets items={page.includes} />
          </Reveal>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-mist">
        <div className="max-w-[1240px] mx-auto px-6 md:px-7">
          <h2 className="text-navy font-bold text-2xl mb-8">The process</h2>
          <ol className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {page.process.map((s, i) => (
              <li key={s.title} className="border-l-2 border-[#9a8200] pl-5">
                <div className="text-[13px] font-bold text-gold-deep tracking-[0.1em]">
                  STEP {String(i + 1).padStart(2, "0")} · {s.who}
                </div>
                <div className="text-navy text-[22px] font-extrabold leading-tight tracking-tight mt-2">{s.title}</div>
                <p className="text-[15px] text-ink-soft mt-2 leading-relaxed">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="py-16 md:py-20 bg-white">
        <div className="max-w-[1240px] mx-auto px-6 md:px-7">
          <h2 className="text-navy font-bold text-2xl mb-8">What to expect</h2>
          <div className="grid md:grid-cols-2 gap-12 md:gap-16">
            <Reveal>
              <h3 className="text-navy font-bold text-lg mb-4">From LConnectiQ</h3>
              <Bullets items={page.expectUs} />
            </Reveal>
            <Reveal delay={0.1}>
              <h3 className="text-navy font-bold text-lg mb-4">From you</h3>
              <Bullets items={page.expectYou} />
            </Reveal>
          </div>
          <div className="mt-12 border-t border-navy/10 pt-8 max-w-[760px]">
            <h3 className="text-navy font-bold text-lg mb-3">Scope</h3>
            <p className="text-ink-soft text-[16px] leading-relaxed">
              <span className="font-semibold text-navy">Not included:</span> {page.notIncluded}
            </p>
            <p className="text-ink-soft text-[16px] leading-relaxed mt-3">
              We don&apos;t provide design services or manage construction. We support project
              execution and information workflows, while decision-making authority stays with the
              professionals responsible for it.
            </p>
          </div>
        </div>
      </section>

      <CTABand />
    </div>
  );
}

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
            <h2 className="text-navy font-bold text-2xl mb-5">What&apos;s included</h2>
            <Bullets items={page.includes} />
          </Reveal>
          <Reveal delay={0.1}>
            <h2 className="text-navy font-bold text-2xl mb-5 md:mt-[52px]">What we need from you</h2>
            <Bullets items={page.needs} />
            <h2 className="text-navy font-bold text-2xl mt-10 mb-4">Scope</h2>
            <p className="text-ink-soft text-[16px] leading-relaxed">
              We don&apos;t provide design services or manage construction. We support project
              execution and information workflows, while decision-making authority stays with the
              professionals responsible for it.
            </p>
          </Reveal>
        </div>
      </section>
      {page.steps && (
        <section className="py-16 md:py-20 bg-mist">
          <div className="max-w-[1240px] mx-auto px-6 md:px-7">
            <h2 className="text-navy font-bold text-2xl mb-8">How it works</h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {page.steps.map((s) => (
                <div key={s.n} className="border-l-2 border-[#9a8200] pl-5">
                  <div className="text-[13px] font-bold text-gold-deep tracking-[0.1em]">{s.n}</div>
                  <div className="text-navy text-[28px] font-extrabold leading-none tracking-tight mt-2">{s.title}</div>
                  <div className="text-sm text-ink-soft mt-3 font-medium">{s.text}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}
      <CTABand />
    </div>
  );
}

import React from "react";
import PageHeader from "@/components/shared/PageHeader";
import CTABand from "@/components/shared/CTABand";
import Eyebrow from "@/components/shared/Eyebrow";
import Reveal from "@/components/shared/Reveal";
import ServiceCard from "@/components/services/ServiceCard";
import { CORE_SERVICES, SUPPORTING_CAPABILITIES } from "@/components/services/servicesData";

export default function Services() {
  return (
    <div>
      <PageHeader
        eyebrow="What we deliver"
        title="Services"
        subtitle="Managed document control, managed project closeout, and structural drafting services, supported by BIM and CAD, project coordination, project controls, construction technology, and workflow improvement."
      />
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-[1240px] mx-auto px-6 md:px-7">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-navy/[0.07] border border-navy/[0.07]">
            {CORE_SERVICES.map((s, i) => (
              <ServiceCard key={s.idx} service={s} delay={i * 0.05} full />
            ))}
          </div>
        </div>
      </section>
      <section className="pb-20 md:pb-24 bg-white">
        <div className="max-w-[1240px] mx-auto px-6 md:px-7">
          <Reveal className="max-w-[760px] mb-10">
            <Eyebrow>Also available</Eyebrow>
            <h2 className="text-navy font-extrabold tracking-tight text-[clamp(26px,3.6vw,40px)] mt-4">
              Supporting capabilities
            </h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-navy/[0.07] border border-navy/[0.07]">
            {SUPPORTING_CAPABILITIES.map((s, i) => (
              <ServiceCard key={s.idx} service={s} delay={i * 0.05} full />
            ))}
          </div>
        </div>
      </section>
      <CTABand />
    </div>
  );
}

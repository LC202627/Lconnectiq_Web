import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import Eyebrow from "@/components/shared/Eyebrow";
import Reveal from "@/components/shared/Reveal";

export default function PositioningSection() {
  return (
    <section className="py-20 md:py-28 bg-white">
      <div className="max-w-[1240px] mx-auto px-6 md:px-7 grid md:grid-cols-[1fr_1.1fr] gap-12 items-start">
        <Reveal>
          <Eyebrow>Who we are</Eyebrow>
          <h2 className="text-navy font-extrabold tracking-tight text-[clamp(26px,3.4vw,40px)] leading-tight mt-4">
            Construction document control and project coordination support for AEC teams.
          </h2>
          <Link
            to="/about"
            className="inline-flex items-center gap-2.5 text-gold-deep font-semibold text-[15px] mt-6 group"
          >
            More about LConnectiQ
            <ArrowRight size={18} className="transition-transform duration-300 group-hover:translate-x-1.5" />
          </Link>
        </Reveal>
        <Reveal delay={0.1} className="space-y-5">
          <p className="text-ink-soft text-[17px] leading-relaxed">
            LConnectiQ is a construction back-office and workflow support company serving the AEC
            industry. We combine experienced human review, disciplined project coordination, and
            structured workflows with supervised technology and automation to help project teams
            stay organized, informed, and in control. We don&apos;t provide design services or
            manage construction. We support project execution and information workflows, while
            decision-making authority stays with the professionals responsible for it.
          </p>
          <p className="text-ink-soft text-[17px] leading-relaxed">
            Most teams already pay for powerful platforms (construction management software, BIM
            tools, cloud drives) but adoption stalls without dedicated support. We make the tools you already own produce:
            faster RFI and submittal cycles, cleaner coordination, enforced version control, and
            closeout readiness from day one.
          </p>
          <p className="text-navy font-semibold text-[17px]">
            No design liability assumed. No scope creep. No ambiguity.
          </p>
        </Reveal>
      </div>
    </section>
  );
}
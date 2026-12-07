import React from "react";
import Eyebrow from "@/components/shared/Eyebrow";
import Reveal from "@/components/shared/Reveal";

const VALUES = [
  {
    title: "Accuracy",
    body: "Drawings, specifications, and logs are checked against the current revision before they leave our hands.",
  },
  {
    title: "Accountability",
    body: "Every submittal, RFI, and transmittal has a named owner and a tracked status.",
  },
  {
    title: "Traceability",
    body: "Revisions, approvals, and correspondence leave a clear audit trail.",
  },
  {
    title: "Discretion",
    body: "Project documents and client information stay confidential.",
  },
];

export default function AboutPrinciples() {
  return (
    <section className="py-20 md:py-24 bg-mist">
      <div className="max-w-[1240px] mx-auto px-6 md:px-7">
        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <Reveal>
            <Eyebrow>Mission</Eyebrow>
            <p className="text-navy font-bold text-[clamp(20px,2.4vw,26px)] leading-snug mt-4">
              Our mission is to keep construction project information controlled, traceable, and
              ready for turnover, from the first RFI to the final O&amp;M manual, so the field and
              design teams can focus on building.
            </p>
          </Reveal>
          <Reveal delay={0.1}>
            <Eyebrow>Vision</Eyebrow>
            <p className="text-navy font-bold text-[clamp(20px,2.4vw,26px)] leading-snug mt-4">
              A construction industry where every project closes out with complete as-builts,
              accurate logs, and records the owner can rely on.
            </p>
          </Reveal>
        </div>

        <div className="mt-16">
          <Reveal>
            <Eyebrow>Values</Eyebrow>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-6">
            {VALUES.map((v, i) => (
              <Reveal key={v.title} delay={i * 0.05} className="border-l-2 border-[#9a8200] pl-5">
                <h3 className="text-navy text-xl font-bold">{v.title}</h3>
                <p className="text-ink-soft text-[15px] leading-relaxed mt-2">{v.body}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className="mt-16 max-w-[760px]">
          <Eyebrow>Technology</Eyebrow>
          <p className="text-ink-soft text-[17px] leading-relaxed mt-4">
            We use construction technology platforms, templates, and controlled automation to keep
            logs and reports consistent. People review the output, and decisions remain with the
            professionals responsible for the project.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

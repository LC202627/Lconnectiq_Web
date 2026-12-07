import React from "react";
import AnimatedStat from "@/components/shared/AnimatedStat";

const STEPS = [
  { n: "01", title: "Assess", text: "Review your project records" },
  { n: "02", title: "Organize", text: "Structure and control documents" },
  { n: "03", title: "Hand over", text: "Deliver the indexed turnover package in the agreed format" },
];

export default function StatsSection() {
  return (
    <section className="bg-white py-16 md:py-20 border-y border-navy/5">
      <div className="max-w-[1240px] mx-auto px-6 md:px-7 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-5 gap-8 md:gap-6">
        {STEPS.map((s) => (
          <div key={s.n} className="border-l-2 border-[#9a8200] pl-5">
            <div className="text-[13px] font-bold text-gold-deep tracking-[0.1em]">{s.n}</div>
            <div className="text-navy text-[clamp(26px,3vw,36px)] font-extrabold leading-none tracking-tight mt-2">
              {s.title}
            </div>
            <div className="text-sm text-ink-soft mt-3 font-medium">{s.text}</div>
          </div>
        ))}
        <div className="border-l-2 border-[#9a8200] pl-5">
          <div className="text-navy text-[clamp(38px,5vw,60px)] font-extrabold leading-none tracking-tight tabular-nums">
            2025
          </div>
          <div className="text-sm text-ink-soft mt-3 font-medium">Established</div>
        </div>
        <AnimatedStat value={1} label="Business-day response on every inquiry" />
      </div>
    </section>
  );
}

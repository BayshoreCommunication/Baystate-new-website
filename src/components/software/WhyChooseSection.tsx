import React from "react";
import { Container } from "@/components/common/Container";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { whyChoose } from "@/data/softwareTech";

export function WhyChooseSection() {
  return (
    <section className="py-20 sm:py-24 bg-navy">
      <Container>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Heading occupies the first cell so 7 reasons fill a 4-column grid */}
          <ScrollReveal className="h-full">
            <div className="h-full flex flex-col justify-center py-2 md:pr-4">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] uppercase mb-4 text-terracotta">
                <span className="w-6 h-[1px] bg-terracotta block" />
                <span>Why Baystate</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-[34px] text-white font-normal leading-[1.2]">
                Why Choose Baystate Planning &amp; Consulting Group?
              </h2>
            </div>
          </ScrollReveal>

          {whyChoose.map((reason, idx) => {
            const Icon = reason.icon;
            return (
              <ScrollReveal key={reason.title} delay={(idx + 1) * 50} className="h-full">
                <div className="group h-full bg-white/[0.04] hover:bg-white/[0.08] rounded-xl border border-white/[0.08] hover:border-terracotta/40 p-7 transition-all duration-300 ease-out hover:-translate-y-1">
                  <span className="w-10 h-10 rounded-lg border border-terracotta/40 text-terracotta flex items-center justify-center mb-5 transition-colors group-hover:bg-terracotta/10">
                    <Icon className="w-5 h-5" aria-hidden="true" />
                  </span>
                  <h3 className="font-serif text-xl text-white font-normal leading-[1.3] mb-2.5">
                    {reason.title}
                  </h3>
                  <p className="text-[13.5px] text-white/60 leading-[1.7]">
                    {reason.description}
                  </p>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

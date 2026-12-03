import React from "react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { industries } from "@/data/softwareTech";

export function IndustriesSection() {
  return (
    <section className="py-20 sm:py-24 bg-navy">
      <Container>
        <ScrollReveal>
          <SectionHeading
            label="Industries We Serve"
            title="Built for public and private organizations"
            description="Baystate provides customized technology solutions across a diverse range of industries."
            isDark
          />
        </ScrollReveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {industries.map((industry, idx) => {
            const Icon = industry.icon;
            return (
              <ScrollReveal key={industry.label} delay={idx * 30} className="h-full">
                <div className="h-full flex items-center gap-3.5 bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] hover:border-terracotta/40 rounded-lg px-5 py-4 transition-colors duration-200">
                  <span className="w-9 h-9 rounded-md border border-terracotta/40 text-terracotta flex items-center justify-center shrink-0">
                    <Icon className="w-4 h-4" aria-hidden="true" />
                  </span>
                  <span className="text-sm text-white/85 leading-snug">
                    {industry.label}
                  </span>
                </div>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

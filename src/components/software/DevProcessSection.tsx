import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { devProcess, softwarePageConfig } from "@/data/softwareTech";

export function DevProcessSection() {
  const { primaryCta } = softwarePageConfig;

  return (
    <section className="py-20 sm:py-24 bg-white">
      <Container>
        <ScrollReveal>
          <SectionHeading
            label="How We Work"
            title="Our Development Process"
            description="A clear, collaborative path from first conversation to long-term support."
          />
        </ScrollReveal>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 list-none m-0 p-0">
          {devProcess.map((step, idx) => (
            <li key={step.stepNum} className="h-full">
              <ScrollReveal delay={idx * 50} className="h-full">
                <div className="group h-full bg-warm-white rounded-xl border border-warm-gray p-7 transition-all duration-300 ease-out hover:-translate-y-1 hover:border-terracotta/35 hover:shadow-[0_12px_28px_rgba(11,30,63,0.08)]">
                  <div className="font-serif text-[44px] leading-none text-terracotta mb-4 select-none">
                    {step.stepNum}
                  </div>
                  <h3 className="text-[15px] font-semibold text-navy leading-snug mb-2.5">
                    {step.title}
                  </h3>
                  <p className="text-[13.5px] text-primary-muted leading-[1.7]">
                    {step.description}
                  </p>
                </div>
              </ScrollReveal>
            </li>
          ))}

          {/* Closing card completes the 4-column grid */}
          <li className="h-full">
            <ScrollReveal delay={devProcess.length * 50} className="h-full">
              <Link
                href={primaryCta.href}
                className="group h-full flex flex-col justify-between bg-navy rounded-xl p-7 border border-navy transition-all duration-300 ease-out hover:-translate-y-1 hover:shadow-[0_12px_28px_rgba(11,30,63,0.25)]"
              >
                <div>
                  <div className="text-[11px] font-medium tracking-[0.2em] uppercase text-terracotta mb-4">
                    Ready to start?
                  </div>
                  <p className="font-serif text-2xl text-white leading-[1.25]">
                    Tell us about your project and we&apos;ll map the first
                    step together.
                  </p>
                </div>
                <span className="inline-flex items-center gap-2 mt-6 text-xs font-medium tracking-[0.08em] uppercase text-terracotta group-hover:text-terracotta-light">
                  {primaryCta.label}
                  <ArrowRight
                    className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </span>
              </Link>
            </ScrollReveal>
          </li>
        </ol>
      </Container>
    </section>
  );
}

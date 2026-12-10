import React from "react";
import { Check } from "lucide-react";
import { Container } from "@/components/common/Container";
import { SectionHeading } from "@/components/common/SectionHeading";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { techServices } from "@/data/softwareTech";

export function TechServicesSection() {
  return (
    <section id="technology-services" className="py-20 sm:py-24 bg-warm-white">
      <Container>
        <ScrollReveal>
          <SectionHeading
            label="What We Build"
            title="Our Technology Services"
            className="mb-8 sm:mb-10"
          />
        </ScrollReveal>

        {/* Jump links to each service */}
        <ScrollReveal delay={60}>
          <nav
            aria-label="Technology services"
            className="flex flex-wrap gap-2 mb-12 sm:mb-14"
          >
            {techServices.map((svc) => (
              <a
                key={svc.id}
                href={`#${svc.id}`}
                className="inline-flex items-center gap-2 text-xs font-medium text-navy bg-white border border-warm-gray hover:border-terracotta hover:text-terracotta px-3.5 py-2 rounded-full transition-colors"
              >
                <span className="text-terracotta font-serif">{svc.num}</span>
                <span>{svc.title}</span>
              </a>
            ))}
          </nav>
        </ScrollReveal>

        <div className="flex flex-col gap-6">
          {techServices.map((svc) => {
            const Icon = svc.icon;
            return (
              <ScrollReveal key={svc.id}>
                <article
                  id={svc.id}
                  className="scroll-mt-32 bg-white rounded-xl border border-warm-gray p-7 sm:p-10 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-8 lg:gap-12 transition-shadow duration-300 hover:shadow-[0_12px_32px_rgba(11,30,63,0.07)]"
                >
                  <div>
                    <div className="flex items-center gap-4 mb-5">
                      <span className="font-serif text-[44px] leading-none text-terracotta select-none">
                        {svc.num}
                      </span>
                      <span className="w-11 h-11 rounded-lg bg-terracotta/10 text-terracotta flex items-center justify-center">
                        <Icon className="w-5 h-5" aria-hidden="true" />
                      </span>
                    </div>
                    <h3 className="font-serif text-2xl sm:text-[28px] text-navy font-normal leading-[1.25] mb-4">
                      {svc.title}
                    </h3>
                    <p className="text-primary-muted text-[15px] leading-[1.8]">
                      {svc.description}
                    </p>
                    {svc.closingNote && (
                      <p className="mt-5 pl-4 border-l-2 border-terracotta text-sm text-primary-text leading-[1.7]">
                        {svc.closingNote}
                      </p>
                    )}
                  </div>

                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2.5 content-start list-none m-0 p-0 lg:pt-2">
                    {svc.items.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-[13.5px] text-primary-text leading-[1.55]"
                      >
                        <span className="w-4 h-4 rounded-full bg-terracotta/15 text-terracotta flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-2.5 h-2.5" aria-hidden="true" />
                        </span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </ScrollReveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}

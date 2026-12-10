import React from "react";
import type { Metadata } from "next";
import { Container } from "@/components/common/Container";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { SoftwareHero } from "@/components/software/SoftwareHero";
import { TechServicesSection } from "@/components/software/TechServicesSection";
import { IndustriesSection } from "@/components/software/IndustriesSection";
import { DevProcessSection } from "@/components/software/DevProcessSection";
import { WhyChooseSection } from "@/components/software/WhyChooseSection";
import { SoftwareCtaSection } from "@/components/software/SoftwareCtaSection";
import {
  softwareCommitment,
  softwareIntro,
  softwarePageConfig,
} from "@/data/softwareTech";

const canonicalUrl = `https://www.baystateplanning.com${softwarePageConfig.path}`;

export const metadata: Metadata = {
  title: softwarePageConfig.seoTitle,
  description: softwarePageConfig.metaDescription,
  alternates: {
    canonical: canonicalUrl,
  },
  openGraph: {
    title: softwarePageConfig.seoTitle,
    description: softwarePageConfig.metaDescription,
    url: canonicalUrl,
    type: "website",
  },
};

export default function SoftwareWebsiteDevelopmentPage() {
  return (
    <main>
      <SoftwareHero />

      {/* Intro */}
      <section className="py-20 sm:py-24 bg-white">
        <Container>
          <div className="grid grid-cols-1 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] gap-12 lg:gap-20 items-center">
            <ScrollReveal>
              <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] uppercase mb-4 text-terracotta">
                <span className="w-6 h-[1px] bg-terracotta block" />
                <span>Digital Transformation</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl lg:text-[42px] text-navy font-normal leading-[1.2] mb-6">
                Practical, secure, and scalable technology
              </h2>
              <div className="space-y-4 text-primary-muted text-base sm:text-lg leading-[1.8]">
                {softwareIntro.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </ScrollReveal>

            <ScrollReveal delay={120}>
              <div className="bg-warm-white rounded-xl border border-warm-gray p-7 sm:p-9">
                <h3 className="text-xs font-semibold text-navy tracking-[0.08em] uppercase mb-5">
                  Our Multidisciplinary Approach
                </h3>
                <ul className="flex flex-col gap-2.5 list-none m-0 p-0">
                  {softwareIntro.disciplines.map((discipline, idx) => (
                    <li
                      key={discipline}
                      className="flex items-center gap-4 p-3.5 bg-white rounded-md border-l-[3px] border-terracotta"
                    >
                      <span className="font-serif text-lg text-terracotta leading-none w-6">
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <span className="text-sm font-medium text-navy">
                        {discipline}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <TechServicesSection />
      <IndustriesSection />
      <DevProcessSection />
      <WhyChooseSection />

      {/* Our Commitment */}
      <section className="py-20 sm:py-24 bg-white text-center">
        <Container>
          <div className="max-w-[820px] mx-auto">
            <ScrollReveal>
              <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-medium tracking-[0.2em] uppercase mb-4 text-terracotta">
                <span className="w-6 h-[1px] bg-terracotta block" />
                <span>Our Commitment</span>
                <span className="w-6 h-[1px] bg-terracotta block" />
              </div>
              <div className="w-[50px] h-[2px] bg-terracotta mx-auto mb-8" />
              <div className="space-y-5 text-primary-muted text-base sm:text-lg leading-[1.8] mb-9">
                {softwareCommitment.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <p className="font-serif text-2xl sm:text-[30px] text-navy leading-[1.35]">
                {softwareCommitment.closing}
              </p>
            </ScrollReveal>
          </div>
        </Container>
      </section>

      <SoftwareCtaSection />
    </main>
  );
}

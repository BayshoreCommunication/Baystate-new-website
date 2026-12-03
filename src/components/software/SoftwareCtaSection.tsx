import React from "react";
import Link from "next/link";
import { Button } from "@/components/common/Button";
import { softwareFinalCta, softwarePageConfig } from "@/data/softwareTech";

export function SoftwareCtaSection() {
  const { primaryCta, secondaryCta, contactCta } = softwarePageConfig;

  return (
    <section className="bg-terracotta py-16 sm:py-20 px-6 text-center">
      <div className="max-w-3xl mx-auto">
        <h2 className="font-serif text-3xl sm:text-[42px] text-white font-normal leading-[1.2] mb-5">
          {softwareFinalCta.heading}
        </h2>

        <div className="space-y-3 text-white/85 text-base font-light leading-[1.75] mb-6">
          {softwareFinalCta.paragraphs.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>

        <p className="font-serif italic text-xl sm:text-2xl text-white mb-9">
          {softwareFinalCta.tagline}
        </p>

        <div className="flex flex-wrap items-center justify-center gap-4">
          <Button href={primaryCta.href} variant="white">
            {primaryCta.label}
          </Button>
          <Link
            href={secondaryCta.href}
            className="inline-flex items-center justify-center px-9 py-3.5 rounded border border-white/70 text-white text-sm font-medium tracking-wider transition-all duration-200 hover:bg-white/10 hover:border-white hover:-translate-y-0.5"
          >
            {secondaryCta.label}
          </Link>
        </div>

        <div className="mt-7 text-sm text-white/80">
          <Link
            href={contactCta.href}
            className="underline underline-offset-4 decoration-white/40 hover:decoration-white"
          >
            {contactCta.label}
          </Link>
          <span className="mx-2 text-white/40">·</span>
          <span>{softwareFinalCta.footnote}</span>
        </div>
      </div>
    </section>
  );
}

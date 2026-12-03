import React from "react";
import Image from "next/image";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { Button } from "@/components/common/Button";
import { Container } from "@/components/common/Container";
import { softwareHero, softwarePageConfig } from "@/data/softwareTech";

export function SoftwareHero() {
  const { primaryCta, secondaryCta } = softwarePageConfig;

  return (
    <div className="relative pt-28 sm:pt-36 pb-16 sm:pb-24 bg-navy overflow-hidden">
      <div className="absolute inset-0 z-0">
        <Image
          src={softwarePageConfig.heroImage}
          alt=""
          fill
          priority
          className="object-cover object-center opacity-15"
        />
      </div>
      <div className="absolute inset-0 z-0 hero-grid-pattern pointer-events-none" />
      <div className="absolute bottom-0 left-0 right-0 h-[160px] bg-gradient-to-t from-navy to-transparent z-0 pointer-events-none" />

      <Container className="relative z-10">
        <Breadcrumb
          items={[
            { label: "Home", href: "/" },
            { label: softwarePageConfig.navLabel },
          ]}
        />

        <div className="inline-flex items-center gap-3 text-terracotta text-[11px] font-medium tracking-[0.22em] uppercase mb-5 animate-hero-1">
          <span className="w-7 h-[1px] bg-terracotta block" />
          <span>{softwareHero.eyebrow}</span>
        </div>

        <h1 className="font-serif text-4xl sm:text-5xl lg:text-[58px] text-white font-normal leading-[1.1] mb-6 max-w-[920px] animate-hero-2">
          {softwareHero.heading}
        </h1>

        <p className="font-serif italic text-terracotta-light text-lg sm:text-xl mb-5 animate-hero-3">
          {softwareHero.tagline}
        </p>

        <p className="text-white/65 text-base sm:text-lg font-light max-w-[660px] leading-[1.75] mb-9 animate-hero-3">
          {softwareHero.description}
        </p>

        <div className="flex flex-wrap items-center gap-4 sm:gap-5 animate-hero-4">
          <Button href={primaryCta.href} variant="primary">
            {primaryCta.label}
          </Button>
          <Button href={secondaryCta.href} variant="ghost">
            {secondaryCta.label}
          </Button>
        </div>
      </Container>
    </div>
  );
}

import React from "react";
import Image from "next/image";
import { Button } from "@/components/common/Button";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative min-h-[680px] h-[92vh] max-h-[1080px] bg-navy flex items-end px-6 sm:px-10 lg:px-[60px] pb-16 sm:pb-24 overflow-hidden pt-28 sm:pt-32"
    >
      {/* Background Image: full-width band under the header on mobile, full-bleed from md up */}
      <div className="absolute inset-x-0 top-[104px] sm:top-[120px] aspect-video md:aspect-auto md:top-0 md:bottom-0 z-0">
        <Image
          src="/images/hero-skyline.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-center md:object-[center_35%]"
        />
        {/* Mobile: fade the bottom of the image band into navy */}
        <div className="md:hidden absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-navy to-transparent" />
      </div>

      {/* Desktop: bottom and left fades keep the text readable over the skyline */}
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none bg-gradient-to-t from-navy from-5% via-navy/75 via-40% to-transparent to-75%" />
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-navy/80 via-navy/30 via-45% to-transparent to-70%" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-[900px]">
        <div className="inline-flex items-center gap-3 text-terracotta-light text-[11px] sm:text-xs font-medium tracking-[0.22em] uppercase mb-5 sm:mb-6 animate-hero-1">
          <span className="w-9 h-[1px] bg-terracotta-light block" />
          <span>{siteConfig.name}</span>
        </div>

        <h1 className="font-serif text-[38px] sm:text-[56px] lg:text-[68px] xl:text-[76px] text-white leading-[1.08] font-normal mb-6 sm:mb-7 drop-shadow-[0_2px_16px_rgba(6,17,31,0.45)] animate-hero-2">
          <span className="sm:block">Smarter Planning,</span>{" "}
          <span className="sm:block">Innovative Technology.</span>{" "}
          <em className="block text-terracotta-light italic">
            Stronger Communities.
          </em>
        </h1>

        <p className="text-white/80 text-base sm:text-lg font-light max-w-[640px] leading-[1.75] mb-9 sm:mb-11 animate-hero-3">
          {siteConfig.heroSubheading}
        </p>

        <div className="flex flex-wrap items-center gap-4 sm:gap-5 animate-hero-4">
          <Button href="#contact" variant="primary">
            Let&apos;s Talk
          </Button>
          <Button href="#services" variant="ghost" className="text-white/85">
            Explore Our Services
          </Button>
        </div>
      </div>
    </section>
  );
}

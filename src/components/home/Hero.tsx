import React from "react";
import Image from "next/image";
import { Button } from "@/components/common/Button";
import { siteConfig } from "@/data/site";

export function Hero() {
  return (
    <section
      id="home"
      className="relative md:min-h-[max(640px,min(92vh,1080px))] bg-navy flex items-end px-6 sm:px-10 lg:px-[60px] pb-12 sm:pb-20 overflow-hidden pt-[calc(104px+34vw)] sm:pt-[calc(120px+34vw)] md:pt-[160px]"
    >
      {/* Background Image: full-width band under the header on mobile, full-bleed from md up */}
      <div className="absolute inset-x-0 top-[104px] sm:top-[120px] aspect-[2/1] md:aspect-auto md:top-0 md:bottom-0 z-0">
        <Image
          src="/images/hero-skyline.jpg"
          alt=""
          fill
          priority
          sizes="100vw"
          quality={85}
          className="object-cover object-center md:object-[center_35%]"
        />
        {/* Mobile: fade the top and bottom of the image band into navy */}
        <div className="md:hidden absolute inset-x-0 top-0 h-2/5 bg-gradient-to-b from-navy to-transparent" />
        <div className="md:hidden absolute inset-x-0 bottom-0 h-3/5 bg-gradient-to-t from-navy to-transparent" />
      </div>

      {/* Desktop: top fade blends the image into the header */}
      <div className="hidden md:block absolute inset-x-0 top-0 h-[440px] z-0 pointer-events-none bg-gradient-to-b from-navy from-[120px] via-navy/50 via-[250px] to-transparent" />

      {/* Desktop: bottom and left fades keep the text readable over the skyline */}
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none bg-gradient-to-t from-navy from-5% via-navy/75 via-40% to-transparent to-75%" />
      <div className="hidden md:block absolute inset-0 z-0 pointer-events-none bg-gradient-to-r from-navy/80 via-navy/30 via-45% to-transparent to-70%" />

      {/* Hero Content */}
      <div className="relative z-10 max-w-[900px]">
        <div className="inline-flex items-center gap-3 text-terracotta-light text-[11px] sm:text-xs font-medium tracking-[0.16em] sm:tracking-[0.22em] uppercase mb-4 sm:mb-6 animate-hero-1">
          <span className="w-9 h-[1px] bg-terracotta-light hidden sm:block" />
          <span>{siteConfig.name}</span>
        </div>

        <h1 className="font-serif text-[length:clamp(1.75rem,min(7.2vw,9vh),4.75rem)] text-white leading-[1.08] font-normal mb-5 sm:mb-7 drop-shadow-[0_2px_16px_rgba(6,17,31,0.45)] animate-hero-2">
          <span className="block">Smarter Planning,</span>{" "}
          <span className="block">Innovative Technology.</span>{" "}
          <em className="block text-terracotta-light italic">
            Stronger Communities.
          </em>
        </h1>

        <p className="text-white/80 text-[15px] sm:text-lg font-light max-w-[640px] leading-[1.7] sm:leading-[1.75] mb-7 sm:mb-10 animate-hero-3">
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

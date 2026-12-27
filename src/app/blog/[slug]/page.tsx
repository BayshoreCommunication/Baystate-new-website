import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import { Container } from "@/components/common/Container";
import { Breadcrumb } from "@/components/common/Breadcrumb";
import { CtaBand } from "@/components/common/CtaBand";
import { BlogCard } from "@/components/blog/BlogCard";
import { ReadingProgress } from "@/components/blog/ReadingProgress";
import { SharePostButton } from "@/components/blog/SharePostButton";
import { siteConfig } from "@/data/site";
import {
  Calendar,
  Clock,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  BookOpen,
} from "lucide-react";

interface BlogPostPageProps {
  params: {
    slug: string;
  };
}

export function generateStaticParams() {
  return blogPosts.map((post) => ({
    slug: post.slug,
  }));
}

export function generateMetadata({ params }: BlogPostPageProps): Metadata {
  const post = blogPosts.find((p) => p.slug === params.slug);

  if (!post) {
    return {
      title: `Article Not Found | ${siteConfig.shortName}`,
    };
  }

  const canonicalUrl = `https://www.baystateplanning.com/blog/${post.slug}`;

  return {
    title: `${post.title} | ${siteConfig.shortName}`,
    description: post.excerpt,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: post.title,
      description: post.excerpt,
      url: canonicalUrl,
      type: "article",
      publishedTime: post.publishedIso,
      authors: [post.author.name],
      images: [
        {
          url: post.image,
          alt: post.imageAlt,
        },
      ],
    },
  };
}

export default function BlogPostDetailPage({ params }: BlogPostPageProps) {
  const currentIndex = blogPosts.findIndex((p) => p.slug === params.slug);

  if (currentIndex === -1) {
    notFound();
  }

  const post = blogPosts[currentIndex];
  const prevPost = currentIndex > 0 ? blogPosts[currentIndex - 1] : null;
  const nextPost =
    currentIndex < blogPosts.length - 1 ? blogPosts[currentIndex + 1] : null;

  const sameCategoryPosts = blogPosts.filter(
    (p) => p.slug !== post.slug && p.category === post.category,
  );
  const otherPosts = blogPosts.filter(
    (p) => p.slug !== post.slug && p.category !== post.category,
  );
  const relatedPosts = [...sameCategoryPosts, ...otherPosts].slice(0, 3);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    image: post.image,
    datePublished: post.publishedIso || post.date,
    author: {
      "@type": "Person",
      name: post.author.name,
    },
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
    mainEntityOfPage: `https://www.baystateplanning.com/blog/${post.slug}`,
  };

  return (
    <main>
      <ReadingProgress />

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Header Banner */}
      <div className="pt-28 sm:pt-36 pb-14 sm:pb-16 bg-navy relative overflow-hidden">
        <div className="absolute inset-0 hero-grid-pattern pointer-events-none" />

        <Container className="relative z-10 max-w-4xl">
          <Breadcrumb
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.category },
            ]}
          />

          <div className="inline-flex items-center gap-2 text-terracotta-light text-xs font-semibold tracking-[0.14em] uppercase mb-4">
            <span className="w-2 h-2 rounded-full bg-terracotta" />
            <span>{post.category}</span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[46px] text-white font-normal leading-[1.15] mb-4">
            {post.title}
          </h1>

          {post.subtitle && (
            <p className="text-white/75 text-base sm:text-lg leading-[1.7] max-w-3xl mb-7 font-light">
              {post.subtitle}
            </p>
          )}

          <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-white/10">
            <div className="flex flex-wrap items-center gap-4 sm:gap-6 text-xs text-white/70">
              <div className="flex items-center gap-2.5">
                {post.author.image && (
                  <div className="relative w-9 h-9 rounded-full overflow-hidden border border-white/20 shrink-0">
                    <Image
                      src={post.author.image}
                      alt={post.author.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                )}
                <div>
                  <div className="text-white font-medium leading-tight">
                    {post.author.name}
                  </div>
                  <div className="text-[11px] text-white/55">
                    {post.author.role}
                  </div>
                </div>
              </div>

              <span className="flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5 text-terracotta-light" />
                {post.date}
              </span>

              <span className="flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-terracotta-light" />
                {post.readTime}
              </span>
            </div>

            <SharePostButton title={post.title} />
          </div>
        </Container>
      </div>

      {/* Main Content */}
      <article className="py-14 sm:py-20 bg-white">
        <Container className="max-w-4xl">
          {/* Back link */}
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-medium uppercase tracking-wider text-terracotta hover:underline mb-8"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all articles</span>
          </Link>

          {/* Featured Image */}
          <div className="relative w-full aspect-[16/9] rounded-2xl overflow-hidden shadow-lg mb-10 sm:mb-12 border border-warm-gray">
            <Image
              src={post.image}
              alt={post.imageAlt}
              fill
              priority
              className="object-cover"
            />
          </div>

          {/* Excerpt callout */}
          <div className="p-6 sm:p-8 bg-warm-white border-l-4 border-terracotta rounded-r-xl mb-10">
            <p className="font-serif italic text-lg sm:text-xl text-navy leading-relaxed">
              &ldquo;{post.excerpt}&rdquo;
            </p>
          </div>

          {/* Key Takeaways + Quick Outline */}
          {post.keyTakeaways && post.keyTakeaways.length > 0 && (
            <div className="mb-12 p-6 sm:p-8 rounded-2xl bg-[#FDF8F5] border border-terracotta/25">
              <div className="flex items-center gap-2.5 text-xs font-semibold tracking-[0.14em] uppercase text-terracotta mb-4">
                <BookOpen className="w-4 h-4" />
                <span>Key Takeaways</span>
              </div>
              <ul className="space-y-2.5 m-0 p-0 list-none">
                {post.keyTakeaways.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-sm sm:text-[15px] text-navy leading-relaxed"
                  >
                    <CheckCircle2 className="w-4 h-4 text-terracotta shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              {post.sections && post.sections.length > 1 && (
                <div className="mt-6 pt-5 border-t border-terracotta/15">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.12em] text-primary-muted mb-2.5">
                    In This Article
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {post.sections.map((section, idx) => (
                      <a
                        key={idx}
                        href={`#section-${idx}`}
                        className="text-xs text-navy bg-white hover:bg-terracotta hover:text-white border border-warm-gray px-3 py-1.5 rounded-full transition-colors duration-150"
                      >
                        {idx + 1}. {section.heading}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Structured Sections or Fallback Paragraphs */}
          {post.sections && post.sections.length > 0 ? (
            <div className="space-y-10">
              {post.sections.map((section, sIdx) => (
                <section
                  key={sIdx}
                  id={`section-${sIdx}`}
                  className="scroll-mt-28 space-y-4"
                >
                  <h2 className="font-serif text-2xl sm:text-[28px] text-navy font-normal leading-snug">
                    {section.heading}
                  </h2>

                  <div className="space-y-4 text-primary-muted text-base sm:text-[17px] leading-[1.85]">
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p key={pIdx}>{paragraph}</p>
                    ))}
                  </div>

                  {section.bullets && section.bullets.length > 0 && (
                    <ul className="mt-4 space-y-2.5 bg-warm-white/70 border border-warm-gray rounded-xl p-5 sm:p-6 list-none m-0">
                      {section.bullets.map((bullet, bIdx) => (
                        <li
                          key={bIdx}
                          className="flex items-start gap-2.5 text-sm sm:text-[15px] text-primary-text leading-relaxed"
                        >
                          <span className="w-1.5 h-1.5 rounded-full bg-terracotta shrink-0 mt-2.5" />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </section>
              ))}
            </div>
          ) : (
            <div className="space-y-6 text-primary-muted text-base sm:text-lg leading-[1.85] font-light">
              {(post.content ?? []).map((paragraph, index) => (
                <p key={index}>{paragraph}</p>
              ))}
            </div>
          )}

          {/* Tags */}
          <div className="mt-12 pt-8 border-t border-warm-gray flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-navy uppercase tracking-wider mr-2">
              Topics:
            </span>
            {post.tags.map((tag, idx) => (
              <span
                key={idx}
                className="text-xs text-navy bg-warm-white border border-warm-gray px-3 py-1.5 rounded-full"
              >
                #{tag}
              </span>
            ))}
          </div>

          {/* Author Box */}
          <div className="mt-10 p-6 sm:p-8 bg-warm-white rounded-2xl border border-warm-gray flex flex-col sm:flex-row items-center sm:items-start gap-5 text-center sm:text-left">
            {post.author.image && (
              <div className="relative w-16 h-16 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm">
                <Image
                  src={post.author.image}
                  alt={post.author.name}
                  fill
                  className="object-cover"
                />
              </div>
            )}
            <div className="flex-1">
              <div className="font-serif text-xl text-navy mb-1">
                Written by {post.author.name}
              </div>
              <div className="text-xs text-terracotta font-medium tracking-wider uppercase mb-2">
                {post.author.role}
              </div>
              <p className="text-sm text-primary-muted leading-relaxed mb-3">
                {post.author.bio ||
                  "Specializing in municipal, regional, and technical planning solutions that help communities deliver housing, infrastructure, and civic technology."}
              </p>
              <Link
                href="/team"
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-navy hover:text-terracotta transition-colors"
              >
                <span>Meet Our Team</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          </div>

          {/* Previous / Next Navigation */}
          {(prevPost || nextPost) && (
            <div className="mt-10 pt-8 border-t border-warm-gray grid grid-cols-1 sm:grid-cols-2 gap-4">
              {prevPost ? (
                <Link
                  href={`/blog/${prevPost.slug}`}
                  className="group p-5 rounded-xl border border-warm-gray bg-white hover:border-terracotta/40 hover:bg-warm-white/60 transition-all"
                >
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-terracotta mb-1.5">
                    <ArrowLeft className="w-3.5 h-3.5 transition-transform group-hover:-translate-x-1" />
                    <span>Previous Article</span>
                  </div>
                  <div className="font-serif text-base text-navy group-hover:text-terracotta transition-colors line-clamp-2">
                    {prevPost.title}
                  </div>
                </Link>
              ) : (
                <div />
              )}

              {nextPost && (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="group p-5 rounded-xl border border-warm-gray bg-white hover:border-terracotta/40 hover:bg-warm-white/60 transition-all sm:text-right"
                >
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-terracotta mb-1.5 sm:justify-end">
                    <span>Next Article</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-1" />
                  </div>
                  <div className="font-serif text-base text-navy group-hover:text-terracotta transition-colors line-clamp-2">
                    {nextPost.title}
                  </div>
                </Link>
              )}
            </div>
          )}
        </Container>
      </article>

      {/* Related Articles */}
      {relatedPosts.length > 0 && (
        <section className="py-16 sm:py-20 bg-warm-white border-t border-warm-gray">
          <Container>
            <div className="mb-10 text-center">
              <div className="inline-flex items-center gap-2.5 text-[11px] font-medium tracking-[0.2em] uppercase mb-3 text-terracotta">
                <span className="w-6 h-[1px] bg-terracotta block" />
                <span>Keep Reading</span>
                <span className="w-6 h-[1px] bg-terracotta block" />
              </div>
              <h2 className="font-serif text-2xl sm:text-3xl text-navy font-normal">
                Related Articles &amp; Insights
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedPosts.map((related) => (
                <BlogCard key={related.slug} post={related} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {/* CTA */}
      <CtaBand
        heading="Discuss Your Planning Challenges with Us"
        description="We partner with municipalities, housing authorities, nonprofits, and builders to solve complex planning, zoning, funding, and civic technology challenges."
        buttonText="Get In Touch"
        buttonHref="/#contact"
      />
    </main>
  );
}

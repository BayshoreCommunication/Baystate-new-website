import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/common/Container";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { SectionHeading } from "@/components/common/SectionHeading";
import { BlogCard } from "@/components/blog/BlogCard";
import { blogPosts } from "@/data/blog";

export function BlogSection() {
  const featuredPost = blogPosts.find((post) => post.featured);
  const newestOthers = [...blogPosts]
    .filter((post) => post.slug !== featuredPost?.slug)
    .sort((a, b) => {
      const timeA = new Date(a.publishedIso || a.date).getTime();
      const timeB = new Date(b.publishedIso || b.date).getTime();
      return timeB - timeA;
    });

  const homePosts = (
    featuredPost ? [featuredPost, ...newestOthers] : newestOthers
  ).slice(0, 3);

  return (
    <section
      id="blog"
      className="py-20 sm:py-24 bg-warm-white border-t border-warm-gray"
    >
      <Container>
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12 sm:mb-14">
          <ScrollReveal>
            <SectionHeading
              label="Insights & Articles"
              title={
                <>
                  Planning <em className="italic text-terracotta">Perspectives</em>
                </>
              }
              description="Practical analysis, regulatory updates, and field notes on housing policy, zoning reform, federal grants, climate resilience, and civic technology."
              className="mb-0 sm:mb-0"
            />
          </ScrollReveal>

          <ScrollReveal delay={100} className="shrink-0">
            <Link
              href="/blog"
              className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.12em] text-navy hover:text-terracotta border border-warm-gray hover:border-terracotta/40 bg-white px-5 py-3 rounded transition-all duration-200 shadow-xs"
            >
              <span>View All Articles</span>
              <ArrowRight className="w-4 h-4 text-terracotta transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </ScrollReveal>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {homePosts.map((post, index) => (
            <ScrollReveal
              key={post.slug}
              delay={index * 80}
              className="h-full"
            >
              <BlogCard post={post} />
            </ScrollReveal>
          ))}
        </div>
      </Container>
    </section>
  );
}

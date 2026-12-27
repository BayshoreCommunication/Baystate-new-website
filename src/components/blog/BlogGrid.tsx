"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { Check, MoreHorizontal, Search, X } from "lucide-react";
import { BlogPost } from "@/types/blog";
import { BlogCard } from "./BlogCard";
import { blogCategories } from "@/data/blog";
import { ScrollReveal } from "@/components/common/ScrollReveal";
import { cn } from "@/lib/utils";

interface BlogGridProps {
  posts: BlogPost[];
}

export function BlogGrid({ posts }: BlogGridProps) {
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [visibleCount, setVisibleCount] = useState<number>(5);
  const [moreOpen, setMoreOpen] = useState(false);

  const pillsWrapperRef = useRef<HTMLDivElement>(null);
  const measureRowRef = useRef<HTMLDivElement>(null);
  const moreMeasureRef = useRef<HTMLSpanElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const wrapper = pillsWrapperRef.current;
    const measureRow = measureRowRef.current;
    if (!wrapper || !measureRow) return;

    const calculateVisible = () => {
      const availableWidth = wrapper.clientWidth;
      if (availableWidth <= 0) return;

      const pillNodes = Array.from(
        measureRow.querySelectorAll<HTMLElement>("[data-measure-pill]"),
      );
      if (pillNodes.length === 0) return;

      const gap = 8; // gap-2 (8px)
      const moreBtnWidth = moreMeasureRef.current?.offsetWidth ?? 44;
      const pillWidths = pillNodes.map((el) => el.offsetWidth);

      const totalWidth = pillWidths.reduce(
        (sum, w, idx) => sum + w + (idx > 0 ? gap : 0),
        0,
      );

      if (totalWidth <= availableWidth) {
        setVisibleCount(pillWidths.length);
        return;
      }

      let used = 0;
      let count = 0;
      for (let i = 0; i < pillWidths.length; i++) {
        const nextWidth = used + (i > 0 ? gap : 0) + pillWidths[i];
        if (nextWidth + gap + moreBtnWidth <= availableWidth) {
          used = nextWidth;
          count++;
        } else {
          break;
        }
      }

      setVisibleCount(Math.max(1, count));
    };

    calculateVisible();

    const observer = new ResizeObserver(() => {
      calculateVisible();
    });
    observer.observe(wrapper);

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!moreOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setMoreOpen(false);
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMoreOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleEscape);
    };
  }, [moreOpen]);

  const visibleCategories = blogCategories.slice(0, visibleCount);
  const overflowCategories = blogCategories.slice(visibleCount);
  const isOverflowSelected = overflowCategories.includes(selectedCategory);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredPosts = useMemo(() => {
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === "All" || post.category === selectedCategory;

      if (!matchesCategory) return false;
      if (!normalizedQuery) return true;

      const haystack = [
        post.title,
        post.subtitle ?? "",
        post.excerpt,
        post.category,
        post.author.name,
        ...post.tags,
      ]
        .join(" ")
        .toLowerCase();

      return haystack.includes(normalizedQuery);
    });
  }, [posts, selectedCategory, normalizedQuery]);

  const showFeaturedSpotlight =
    selectedCategory === "All" && normalizedQuery.length === 0;

  const featuredPost = showFeaturedSpotlight
    ? posts.find((p) => p.featured) || posts[0]
    : null;

  const gridPosts = featuredPost
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  const resetFilters = () => {
    setSelectedCategory("All");
    setSearchQuery("");
    setMoreOpen(false);
  };

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Filter & Search Bar */}
      <ScrollReveal className="space-y-6 relative z-30">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Single-line Category Pills + 3-dot More Button */}
          <div ref={pillsWrapperRef} className="relative flex-1 min-w-0">
            {/* Hidden measurement row */}
            <div
              ref={measureRowRef}
              aria-hidden="true"
              className="flex items-center gap-2 invisible pointer-events-none absolute top-0 left-0 whitespace-nowrap -z-10"
            >
              {blogCategories.map((cat) => (
                <span
                  key={cat}
                  data-measure-pill
                  className="text-xs sm:text-[13px] font-medium tracking-[0.02em] px-4 py-2 rounded-full border whitespace-nowrap"
                >
                  {cat}
                </span>
              ))}
              <span
                ref={moreMeasureRef}
                className="inline-flex items-center justify-center px-3 py-2 rounded-full border text-xs sm:text-[13px]"
              >
                <MoreHorizontal className="w-4 h-4" />
              </span>
            </div>

            {/* Actual single-line pills */}
            <div className="flex items-center gap-2 flex-nowrap">
              {visibleCategories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setSelectedCategory(cat);
                    setMoreOpen(false);
                  }}
                  className={cn(
                    "text-xs sm:text-[13px] font-medium tracking-[0.02em] px-4 py-2 rounded-full transition-all duration-200 border whitespace-nowrap shrink-0",
                    selectedCategory === cat
                      ? "bg-terracotta text-white border-terracotta shadow-sm"
                      : "bg-warm-white text-navy border-warm-gray hover:border-terracotta/50",
                  )}
                >
                  {cat}
                </button>
              ))}

              {overflowCategories.length > 0 && (
                <div ref={dropdownRef} className="relative shrink-0">
                  <button
                    type="button"
                    onClick={() => setMoreOpen((prev) => !prev)}
                    aria-label="More categories"
                    aria-expanded={moreOpen}
                    title={
                      isOverflowSelected
                        ? `Category: ${selectedCategory}`
                        : "More categories"
                    }
                    className={cn(
                      "inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-full transition-all duration-200 border whitespace-nowrap",
                      isOverflowSelected || moreOpen
                        ? "bg-terracotta text-white border-terracotta shadow-sm"
                        : "bg-warm-white text-navy border-warm-gray hover:border-terracotta/50",
                    )}
                  >
                    <MoreHorizontal className="w-4 h-4" />
                  </button>

                  {moreOpen && (
                    <div className="absolute left-0 lg:right-0 lg:left-auto top-full mt-2 min-w-[210px] bg-white rounded-xl p-1.5 shadow-[0_16px_40px_rgba(0,0,0,0.14)] border border-warm-gray z-50">
                      {overflowCategories.map((cat) => {
                        const isActive = selectedCategory === cat;
                        return (
                          <button
                            key={cat}
                            type="button"
                            onClick={() => {
                              setSelectedCategory(cat);
                              setMoreOpen(false);
                            }}
                            className={cn(
                              "w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-lg text-left text-[13px] transition-colors",
                              isActive
                                ? "bg-[#FDF8F5] text-terracotta font-medium"
                                : "text-navy hover:bg-warm-white hover:text-terracotta",
                            )}
                          >
                            <span className="whitespace-nowrap">{cat}</span>
                            {isActive && (
                              <Check className="w-3.5 h-3.5 text-terracotta shrink-0" />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
            </div>
          </div>

          {/* Search Input */}
          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-primary-muted absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search articles or topics..."
              aria-label="Search blog articles"
              className="w-full pl-10 pr-9 py-2.5 text-sm bg-warm-white text-navy placeholder:text-primary-muted/70 rounded-full border border-warm-gray focus:outline-none focus:border-terracotta transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-muted hover:text-navy"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>
        </div>

        {/* Results Meta */}
        <div className="flex items-center justify-between text-xs text-primary-muted border-b border-warm-gray pb-3">
          <span>
            Showing{" "}
            <strong className="text-navy font-semibold">
              {filteredPosts.length}
            </strong>{" "}
            {filteredPosts.length === 1 ? "article" : "articles"}
            {selectedCategory !== "All" ? ` in ${selectedCategory}` : ""}
            {normalizedQuery ? ` matching “${searchQuery.trim()}”` : ""}
          </span>

          {(selectedCategory !== "All" || normalizedQuery) && (
            <button
              type="button"
              onClick={resetFilters}
              className="text-terracotta font-medium hover:underline"
            >
              Reset filters
            </button>
          )}
        </div>
      </ScrollReveal>

      {/* Featured Post (only on All view without search) */}
      {featuredPost && (
        <ScrollReveal delay={80}>
          <BlogCard post={featuredPost} featured />
        </ScrollReveal>
      )}

      {/* Posts Grid */}
      {gridPosts.length > 0 && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {gridPosts.map((post, index) => (
            <ScrollReveal key={post.slug} delay={index * 60} className="h-full">
              <BlogCard post={post} />
            </ScrollReveal>
          ))}
        </div>
      )}

      {filteredPosts.length === 0 && (
        <div className="text-center py-16 px-6 bg-warm-white rounded-2xl border border-warm-gray">
          <p className="font-serif text-2xl text-navy mb-2">
            No matching articles found
          </p>
          <p className="text-sm text-primary-muted mb-6">
            Try clearing your search or selecting another planning topic.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="inline-flex items-center justify-center px-5 py-2.5 rounded-md bg-terracotta text-white text-xs font-medium uppercase tracking-wider hover:bg-terracotta-light transition-colors"
          >
            View All Articles
          </button>
        </div>
      )}
    </div>
  );
}

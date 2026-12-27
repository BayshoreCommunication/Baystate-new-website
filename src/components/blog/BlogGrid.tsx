"use client";

import React, { useMemo, useState } from "react";
import { Search, X } from "lucide-react";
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
  };

  return (
    <div className="space-y-10 sm:space-y-12">
      {/* Filter & Search Bar */}
      <ScrollReveal className="space-y-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4">
          {/* Category Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {blogCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "text-xs sm:text-[13px] font-medium tracking-[0.02em] px-4 py-2 rounded-full transition-all duration-200 border",
                  selectedCategory === cat
                    ? "bg-terracotta text-white border-terracotta shadow-sm"
                    : "bg-warm-white text-navy border-warm-gray hover:border-terracotta/50",
                )}
              >
                {cat}
              </button>
            ))}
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

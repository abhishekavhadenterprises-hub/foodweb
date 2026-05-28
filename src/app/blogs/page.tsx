"use client";

import { useState } from "react";
import { blogPosts } from "@/data/blogs";
import { FeaturedBlogHero } from "@/components/pages/blogs/FeaturedBlogHero";
import { BlogFilters } from "@/components/pages/blogs/BlogFilters";
import { BlogGrid } from "@/components/pages/blogs/BlogGrid";
import { FarmVlogs } from "@/components/pages/blogs/FarmVlogs";
import { SocialFeed } from "@/components/pages/blogs/SocialFeed";
import { NewsletterSubscribe } from "@/components/pages/blogs/NewsletterSubscribe";

const categories = ["All", "Nutrition", "Farm Stories", "Recipes", "Dairy Science", "Sustainability"];

export default function BlogsPage() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");

  const featuredPost = blogPosts.find(post => post.featured) || blogPosts[0];
  
  const filteredPosts = blogPosts.filter(post => {
    const matchesCategory = activeCategory === "All" || post.category === activeCategory;
    const matchesSearch = post.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          post.excerpt.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  const handleReset = () => {
    setActiveCategory("All");
    setSearchQuery("");
  };

  return (
    <div className="min-h-screen bg-background">
      <FeaturedBlogHero post={featuredPost} />
      <BlogFilters 
        categories={categories}
        activeCategory={activeCategory}
        setActiveCategory={setActiveCategory}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
      />
      <BlogGrid posts={filteredPosts} onReset={handleReset} />
      <FarmVlogs />
      <SocialFeed />
      <NewsletterSubscribe />
    </div>
  );
}

"use client";

import { motion } from "motion/react";
import { Search, X } from "lucide-react";
import { cn } from "@/lib/utils";
import Magnetic from "@/components/ui/motion/Magnetic";

interface BlogFiltersProps {
  categories: string[];
  activeCategory: string;
  setActiveCategory: (category: string) => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
}

export function BlogFilters({
  categories,
  activeCategory,
  setActiveCategory,
  searchQuery,
  setSearchQuery,
}: BlogFiltersProps) {
  return (
    <div className="sticky top-24 z-30 py-8 bg-background/80 backdrop-blur-3xl border-y border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
          
          {/* Categories with Sliding Indicator */}
          <div className="flex items-center gap-2 bg-muted/30 p-1.5 rounded-full border border-border overflow-x-auto no-scrollbar max-w-full">
            {categories.map((category) => {
              const isActive = activeCategory === category;
              return (
                <Magnetic key={category}>
                  <button
                    onClick={() => setActiveCategory(category)}
                    className={cn(
                      "relative px-6 py-2.5 text-[11px] font-black uppercase tracking-widest transition-colors duration-500 whitespace-nowrap",
                      isActive ? "text-primary" : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="blog-filter-pill"
                        className="absolute inset-0 bg-white rounded-full shadow-sm border border-black/5"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                </Magnetic>
              );
            })}
          </div>

          {/* Search Bar */}
          <div className="relative w-full lg:w-96 group">
            <Search className="absolute left-6 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" size={20} />
            <input
              type="text"
              placeholder="Search journals..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-14 pl-16 pr-12 bg-muted/30 border border-border rounded-full focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all font-medium"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-6 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-primary"
              >
                <X size={18} />
              </button>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}

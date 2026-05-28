"use client";

import { motion, AnimatePresence } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Clock, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PerspectiveCard } from "@/components/ui/motion/PerspectiveCard";

export function BlogGrid({ posts, onReset }: { posts: any[]; onReset: () => void }) {
  if (posts.length === 0) {
    return (
      <div className="py-32 text-center space-y-8">
        <div className="w-24 h-24 bg-muted rounded-full flex items-center justify-center mx-auto text-muted-foreground">
          <ChevronRight size={40} className="rotate-90" />
        </div>
        <div className="space-y-2">
           <h3 className="text-3xl font-bold">No journals found</h3>
           <p className="text-muted-foreground">Try adjusting your filters or search query.</p>
        </div>
        <Button onClick={onReset} variant="outline" className="rounded-full">
          Reset all filters
        </Button>
      </div>
    );
  }

  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          <AnimatePresence mode="popLayout">
            {posts.map((post, i) => (
              <motion.div
                layout
                key={post.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.6, delay: (i % 3) * 0.1 }}
                viewport={{ once: true }}
              >
                <Link href={`/blogs/${post.id}`} className="group block">
                  <PerspectiveCard className="h-full">
                    <div className="relative h-full flex flex-col bg-white border border-border rounded-[40px] overflow-hidden hover:border-primary/20 hover:shadow-2xl transition-all duration-500">
                      
                      {/* Image Container */}
                      <div className="relative h-72 overflow-hidden">
                        <Image 
                          src={post.image} 
                          alt={post.title} 
                          fill 
                          className="object-cover group-hover:scale-110 transition-transform duration-1000"
                        />
                        <div className="absolute top-6 left-6 px-4 py-1 bg-white/90 backdrop-blur-md rounded-full">
                          <span className="text-[10px] font-black uppercase tracking-widest text-primary">
                            {post.category}
                          </span>
                        </div>
                      </div>

                      {/* Content Container */}
                      <div className="p-10 flex-1 flex flex-col justify-between space-y-8">
                        <div className="space-y-4">
                          <div className="flex items-center gap-4 text-[10px] font-black uppercase tracking-widest text-muted-foreground">
                            <span>{post.date}</span>
                            <span className="w-1 h-1 rounded-full bg-border" />
                            <div className="flex items-center gap-1.5">
                              <Clock size={12} />
                              {post.readTime}
                            </div>
                          </div>
                          <h3 className="text-3xl font-bold tracking-tight text-foreground group-hover:text-primary transition-colors leading-tight">
                            {post.title}
                          </h3>
                          <p className="text-muted-foreground line-clamp-3 leading-relaxed font-medium">
                            {post.excerpt}
                          </p>
                        </div>

                        <div className="pt-6 border-t border-border flex items-center justify-between group/btn">
                           <span className="text-[11px] font-black uppercase tracking-[0.2em] text-primary">Read Narrative</span>
                           <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-primary group-hover/btn:bg-primary group-hover/btn:text-white transition-all">
                              <ArrowUpRight size={20} />
                           </div>
                        </div>
                      </div>
                    </div>
                  </PerspectiveCard>
                </Link>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

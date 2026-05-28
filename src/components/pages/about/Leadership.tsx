"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { SplitText } from "@/components/ui/motion/SplitText";

export function Leadership() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const imageScale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);

  return (
    <section ref={containerRef} className="py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="relative bg-primary rounded-[80px] p-12 md:p-32 overflow-hidden shadow-2xl">
          {/* Subtle geometric background patterns */}
          <div className="absolute inset-0 opacity-10 pointer-events-none">
            <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_top_right,rgba(255,255,255,0.2),transparent_70%)]" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
            <div className="space-y-10">
              <div className="space-y-6">
                <span className="text-secondary font-bold tracking-[0.5em] uppercase text-[10px]">The Founders</span>
                <SplitText 
                  text="Soil-Level Credibility." 
                  className="font-heading text-5xl md:text-7xl font-bold text-white leading-[1.1] tracking-tighter" 
                />
              </div>
              
              <div className="space-y-8">
                <motion.p 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-2xl text-white/90 leading-relaxed font-serif italic relative pl-12"
                >
                  <span className="absolute left-0 top-0 text-7xl text-secondary/30 leading-none">"</span>
                  Healthy Life is built on generations of farming knowledge and a deep understanding of dairy at its roots.
                </motion.p>
                <div className="space-y-6 text-white/70 leading-relaxed font-medium text-lg">
                  <p>
                    Coming from a farming background, our founders have always believed that quality begins 
                    at the source. Their hands-on experience with cattle care, milk production, and local 
                    sourcing forms the foundation of everything we do today.
                  </p>
                  <p className="text-white font-bold tracking-tight">
                    This is not a corporate idea — it is a farm-born vision, brought to life with modern systems.
                  </p>
                </div>
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex items-center gap-6 pt-4"
              >
                <div className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-secondary animate-pulse">
                  <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 15h-2v-6h2v6zm0-8h-2V7h2v2z" />
                  </svg>
                </div>
                <div>
                  <p className="text-white font-bold uppercase tracking-widest text-[10px]">Heritage Verified</p>
                  <p className="text-white/40 text-[9px] uppercase tracking-widest">Est. Nashik District</p>
                </div>
              </motion.div>
            </div>

            <motion.div 
              style={{ y: imageY, scale: imageScale }}
              className="relative aspect-square lg:h-[600px] rounded-[60px] overflow-hidden group border-[12px] border-white/5 shadow-[0_64px_128px_-32px_rgba(0,0,0,0.5)]"
            >
              <Image 
                src="/farm_family_legacy_1778479708102.png" 
                alt="Founding Family Legacy" 
                fill 
                className="object-cover group-hover:scale-105 transition-transform duration-[2s]" 
              />
              <div className="absolute inset-0 bg-linear-to-t from-primary/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { SplitText } from "@/components/ui/motion/SplitText";

export function QualityHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[80vh] flex items-center overflow-hidden bg-background pt-20"
    >
      <motion.div 
        style={{ scale }}
        className="absolute inset-0 z-0"
      >
        <Image 
          src="/fresh_milk_pour_png_1778576685117.png" 
          alt="Quality Standards" 
          fill 
          className="object-cover brightness-[0.6]"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-transparent to-background" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-6">
        <motion.div
          style={{ y, opacity }}
          className="max-w-4xl space-y-10"
        >
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 1 }}
              className="inline-flex items-center gap-3 px-4 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full"
            >
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-white text-[10px] font-bold uppercase tracking-[0.4em]">
                21+ Quality Checks &bull; Certified Pure
              </span>
            </motion.div>

            <div className="space-y-2">
              <SplitText 
                text="The Science of" 
                className="font-heading text-6xl md:text-[110px] font-bold text-white leading-[0.85] tracking-tighter" 
              />
              <SplitText 
                text="Absolute Purity." 
                delay={0.5}
                className="font-heading text-6xl md:text-[110px] font-bold text-secondary italic leading-[0.85] tracking-tighter" 
              />
            </div>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl font-medium tracking-tight"
          >
            We don't just follow standards; we set them. Our quality control 
            begins before the first drop is milked and continues until it 
            reaches your doorstep.
          </motion.p>
        </motion.div>
      </div>

      {/* Floating Elements for "Award Winning" feel */}
      <motion.div 
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-1/4 right-1/4 w-32 h-32 bg-secondary/10 blur-[80px] rounded-full"
      />
    </section>
  );
}

"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { ArrowRight, Play } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

export function AboutHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const textY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const imageY = useTransform(scrollYProgress, [0, 1], [0, -100]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  return (
    <section 
      ref={containerRef}
      className="relative min-h-[90vh] flex items-center overflow-hidden bg-background pt-20"
    >
      {/* Background Cinematic Image with Parallax */}
      <motion.div 
        style={{ y: imageY }}
        className="absolute inset-0 z-0"
      >
        <Image 
          src="/healthy_life_hero_farm_1778479473339.png" 
          alt="The Healthy Life Farm" 
          fill 
          className="object-cover brightness-[0.7] contrast-[1.1]"
          priority
        />
        <div className="absolute inset-0 bg-linear-to-b from-background/20 via-transparent to-background" />
      </motion.div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="max-w-5xl">
          <motion.div
            style={{ y: textY, opacity }}
            className="space-y-12"
          >
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 1 }}
                className="inline-flex items-center gap-3 px-4 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full"
              >
                <span className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                <span className="text-white text-[10px] font-bold uppercase tracking-[0.3em]">
                  Founded August 2020 &bull; Our Heritage
                </span>
              </motion.div>

              <div className="space-y-2">
                <SplitText 
                  text="Rooted in" 
                  className="font-heading text-6xl md:text-[100px] font-bold text-white leading-[0.8] tracking-tighter" 
                />
                <SplitText 
                  text="Excellence." 
                  delay={0.5}
                  className="font-heading text-6xl md:text-[100px] font-bold text-secondary italic leading-[0.8] tracking-tighter" 
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="text-xl md:text-2xl text-white/80 leading-relaxed max-w-2xl font-medium tracking-tight"
              >
                We're more than a dairy company. We're a community-driven movement 
                dedicated to restoring the purity of nature to your daily life.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="flex flex-col sm:flex-row gap-8 items-center"
            >
              <Magnetic>
                <Button size="lg" className="h-20 px-12 rounded-2xl bg-secondary hover:bg-secondary/90 text-primary font-bold text-xl shadow-2xl transition-all group">
                  Discover Our Story
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Magnetic>
              <Magnetic>
                <button className="flex items-center gap-4 group">
                  <div className="w-16 h-16 rounded-full border border-white/30 flex items-center justify-center group-hover:bg-white/10 transition-all">
                    <Play className="text-white fill-current" size={20} />
                  </div>
                  <span className="text-white font-bold tracking-widest uppercase text-xs">Watch Film</span>
                </button>
              </Magnetic>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 text-white/40"
      >
        <span className="text-[10px] font-bold uppercase tracking-[0.4em] vertical-text">Scroll</span>
        <div className="w-[1px] h-16 bg-linear-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}

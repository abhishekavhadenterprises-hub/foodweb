"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, Handshake, Users, Globe } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

export function PartnerHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1, 1.3]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[900px] flex items-center overflow-hidden bg-background">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ scale: imgScale }} className="relative w-full h-full">
          <Image 
            src="/farm_family_legacy_1778479708102.png" 
            alt="Partnership Heritage" 
            fill 
            className="object-cover brightness-[0.4]"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/20 via-transparent to-background" />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div style={{ y: contentY }} className="max-w-5xl space-y-16">
          
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-4 px-6 py-2 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-full"
            >
              <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
              <span className="text-white font-bold tracking-[0.5em] uppercase text-[10px]">Strategic Alliances</span>
            </motion.div>

            <div className="space-y-6">
              <SplitText 
                text="Grow with" 
                className="font-heading text-6xl md:text-[120px] font-bold text-white leading-[0.8] tracking-tighter" 
              />
              <SplitText 
                text="The Heritage." 
                delay={0.5}
                className="font-heading text-6xl md:text-[120px] font-bold text-secondary italic leading-[0.8] tracking-tighter" 
              />
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="text-xl md:text-3xl text-white/70 leading-relaxed max-w-3xl font-medium tracking-tight"
            >
              We're looking for visionary partners to scale the pure-dairy movement. 
              Join an ecosystem built on trust, transparency, and top-tier logistics.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-8"
          >
            <Magnetic>
              <Button size="lg" className="h-24 px-16 rounded-3xl bg-secondary text-primary hover:bg-secondary/90 font-bold text-2xl shadow-2xl transition-all group">
                Become a Partner
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button size="lg" variant="ghost" className="h-24 px-14 rounded-3xl border border-white/20 bg-white/5 backdrop-blur-md text-white hover:bg-white/20 font-bold text-2xl transition-all">
                Download Deck
              </Button>
            </Magnetic>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-12 pt-16">
            {[
              { icon: Handshake, val: "500+", label: "B2B Partners" },
              { icon: Users, val: "10k+", label: "Daily Deliveries" },
              { icon: Globe, val: "12+", label: "Major Cities" },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + (i * 0.1) }}
                className="space-y-2"
              >
                <div className="text-secondary mb-2"><stat.icon size={24} /></div>
                <p className="text-4xl font-black text-white tabular-nums">{stat.val}</p>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">{stat.label}</p>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>

      {/* Decorative Accents */}
      <div className="absolute bottom-12 right-12 hidden lg:block">
         <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-32 h-32 border-2 border-dashed border-white/10 rounded-full flex items-center justify-center"
         >
            <div className="w-16 h-16 border border-secondary/20 rounded-full" />
         </motion.div>
      </div>
    </section>
  );
}

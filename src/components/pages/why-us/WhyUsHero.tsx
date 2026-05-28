"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShieldCheck, Zap, Award } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

export function WhyUsHero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={containerRef} className="relative h-screen min-h-[900px] flex items-center overflow-hidden bg-background">
      {/* Cinematic Background */}
      <div className="absolute inset-0 z-0">
        <motion.div style={{ scale: imgScale, opacity }} className="relative w-full h-full">
          <Image 
            src="/healthy_life_hero_farm_1778479473339.png" 
            alt="Pure Dairy Heritage" 
            fill 
            className="object-cover brightness-[0.35]"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/40 via-transparent to-background" />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div style={{ y: contentY }} className="max-w-5xl space-y-12">
          
          <div className="space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="inline-flex items-center gap-4 px-6 py-2 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-full"
            >
              <Award size={16} className="text-secondary" />
              <span className="text-white font-bold tracking-[0.5em] uppercase text-[10px]">The Gold Standard</span>
            </motion.div>

            <div className="space-y-6">
              <SplitText 
                text="The Choice of" 
                className="font-heading text-6xl md:text-[120px] font-bold text-white leading-[0.8] tracking-tighter" 
              />
              <SplitText 
                text="The Connoisseur." 
                delay={0.5}
                className="font-heading text-6xl md:text-[120px] font-bold text-primary italic leading-[0.8] tracking-tighter" 
              />
            </div>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 1 }}
              className="text-xl md:text-3xl text-white/70 leading-relaxed max-w-3xl font-medium tracking-tight"
            >
              We didn't just build a dairy brand; we engineered a movement for 
              uncompromising purity and zero-chemical heritage.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-8"
          >
            <Magnetic>
              <Button size="lg" className="h-24 px-16 rounded-[2rem] bg-primary text-white hover:bg-primary/90 font-bold text-2xl shadow-2xl transition-all group">
                Join the Movement
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Magnetic>
            <Magnetic>
              <div className="flex items-center gap-6 px-8 h-24 rounded-[2rem] border border-white/20 bg-white/5 backdrop-blur-md text-white">
                 <ShieldCheck className="text-secondary" size={32} />
                 <div>
                    <p className="text-xs font-black uppercase tracking-widest text-white/40">Certification</p>
                    <p className="text-xl font-bold">100% Lab Tested</p>
                 </div>
              </div>
            </Magnetic>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 pt-16 border-t border-white/10">
            {[
              { val: "24+", label: "Purity Tests", icon: Zap },
              { val: "0.00%", label: "Adulteration", icon: ShieldCheck },
              { val: "4Hrs", label: "Farm-to-Door", icon: Zap },
              { val: "Elite", label: "Cold Chain", icon: ShieldCheck },
            ].map((stat, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.5 + (i * 0.1) }}
                className="space-y-1"
              >
                <p className="text-4xl font-black text-white tabular-nums">{stat.val}</p>
                <p className="text-[10px] font-black uppercase tracking-[0.4em] text-white/40">{stat.label}</p>
              </motion.div>
            ))}
          </div>

        </motion.div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
}

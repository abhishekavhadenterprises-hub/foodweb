"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ShieldCheck, Heart, Leaf, Sparkles, Activity } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

const pillars = [
  {
    icon: Leaf,
    title: "Ethical Sourcing",
    desc: "Partnering directly with local farmers who share our zero-chemical values.",
    color: "bg-emerald-500/10 text-emerald-600"
  },
  {
    icon: Activity,
    title: "24-Hour Purity",
    desc: "From the farm to your doorstep within hours of milking, guaranteed.",
    color: "bg-blue-500/10 text-blue-600"
  },
  {
    icon: Heart,
    title: "Cattle Welfare",
    desc: "Stress-free environment ensuring the highest quality organic profile.",
    color: "bg-rose-500/10 text-rose-600"
  },
  {
    icon: Sparkles,
    title: "Elite Testing",
    desc: "Daily 24-point laboratory checks for absolute product safety.",
    color: "bg-amber-500/10 text-amber-600"
  }
];

export function Philosophy() {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ["-10%", "10%"]);
  const watermarkX = useTransform(scrollYProgress, [0, 1], ["10%", "-10%"]);

  return (
    <section ref={containerRef} className="relative py-48 bg-background overflow-hidden z-10">
      {/* 1. Cinematic Background Watermark */}
      <motion.div 
        style={{ x: watermarkX }}
        className="absolute top-1/2 left-0 -translate-y-1/2 text-primary/[0.03] font-heading text-[35vw] font-bold select-none pointer-events-none tracking-tighter uppercase whitespace-nowrap leading-none z-0"
      >
        Legacy
      </motion.div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 lg:gap-32 items-center">

          {/* LEFT: The Visual Centerpiece */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, x: -50 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-[4/5] rounded-[4rem] overflow-hidden shadow-[0_64px_128px_-32px_rgba(0,0,0,0.15)] border-[12px] border-white group"
            >
              <motion.div style={{ y: imageY }} className="absolute inset-0 scale-125">
                <Image
                  src="/happy_family_milk_png_1778576703693.png"
                  alt="Our farming legacy"
                  fill
                  unoptimized
                  className="object-cover transition-transform duration-1000 group-hover:scale-105"
                />
              </motion.div>
              <div className="absolute inset-0 bg-linear-to-t from-black/20 via-transparent to-transparent" />
            </motion.div>

            {/* Experience Floating Badge - Refined */}
            <motion.div 
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.8 }}
              className="absolute -bottom-8 -right-8 bg-secondary text-primary p-10 rounded-[3rem] shadow-2xl z-20 border-8 border-background"
            >
              <div className="space-y-0 text-center">
                <span className="block text-5xl font-black font-heading tracking-tighter">30+</span>
                <span className="text-[10px] font-black uppercase tracking-[0.4em] opacity-60">Years</span>
              </div>
            </motion.div>
          </div>

          {/* RIGHT: Editorial Content */}
          <div className="lg:col-span-7 space-y-20">
            <div className="space-y-10">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4"
              >
                <div className="h-[2px] w-16 bg-primary" />
                <span className="text-primary font-bold tracking-[0.6em] uppercase text-[10px]">The Pure Philosophy</span>
              </motion.div>

              <div className="space-y-6">
                <SplitText 
                  text="Rooted in Nature." 
                  className="font-heading text-6xl md:text-[100px] font-bold text-foreground leading-[0.8] tracking-tighter" 
                />
                <SplitText 
                  text="Driven by Trust." 
                  delay={0.4}
                  className="font-heading text-6xl md:text-[100px] font-bold text-primary italic leading-[0.8] tracking-tighter" 
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.8 }}
                className="text-2xl md:text-3xl text-foreground/40 leading-relaxed font-medium max-w-2xl tracking-tight"
              >
                We believe milk is more than just nutrition—it's a sacred ritual of health. 
                Our mission is to bridge ancient wisdom with modern safety.
              </motion.p>
            </div>

            {/* Core Pillars (Elite Minimalist Grid) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
              {pillars.map((pill, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, delay: 0.1 * i + 1 }}
                  className="group relative p-10 rounded-[3rem] bg-white border border-border/60 hover:border-primary/20 hover:shadow-2xl transition-all duration-500 overflow-hidden"
                >
                  <div className={cn("w-16 h-16 rounded-2xl flex items-center justify-center transition-all duration-500 mb-8 group-hover:scale-110 shadow-sm", pill.color)}>
                    <pill.icon size={28} />
                  </div>
                  <h4 className="font-heading text-3xl font-bold text-foreground mb-4 group-hover:text-primary transition-colors">
                    {pill.title}
                  </h4>
                  <p className="text-base text-foreground/40 font-medium leading-relaxed">
                    {pill.desc}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 1.5 }}
              className="flex flex-col sm:flex-row gap-8 pt-10"
            >
              <Magnetic>
                 <Link
                   href="/quality"
                   className="inline-flex items-center justify-center gap-6 bg-primary text-white px-12 py-8 rounded-3xl font-black text-xl hover:scale-105 transition-all shadow-2xl shadow-primary/20 group"
                 >
                   The Quality Code
                   <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                 </Link>
              </Magnetic>
              <Magnetic>
                 <Link
                   href="/about"
                   className="inline-flex items-center justify-center gap-6 bg-white text-foreground px-12 py-8 rounded-3xl font-black text-xl border border-border hover:bg-muted transition-all"
                 >
                   Our Farm Legacy
                 </Link>
              </Magnetic>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

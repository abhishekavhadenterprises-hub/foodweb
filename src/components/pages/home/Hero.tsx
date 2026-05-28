"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { useRef, useEffect, useState } from "react";
import { ArrowRight, Play, CheckCircle2, ShieldCheck, Award, TrendingUp, Sparkles } from "lucide-react";
import Magnetic from "@/components/ui/motion/Magnetic";
import { SplitText } from "@/components/ui/motion/SplitText";
import { PerspectiveCard } from "@/components/ui/motion/PerspectiveCard";

export function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);

  // 1. Mouse Interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 50, stiffness: 200 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 200 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth - 0.5) * 40);
      mouseY.set((clientY / innerHeight - 0.5) * 40);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // 2. Scroll Parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  const contentY = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const bgScale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const bgOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0.3]);

  // 3. Simulated Data
  const [purity, setPurity] = useState(99.98);
  useEffect(() => {
    const interval = setInterval(() => {
      setPurity(prev => {
        const next = prev + (Math.random() - 0.5) * 0.01;
        return Number(Math.max(99.95, Math.min(99.99, next)).toFixed(2));
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <section
      ref={containerRef}
      className="relative min-h-screen flex items-center overflow-hidden bg-background"
    >
      {/* Background Parallax Layer */}
      <div className="absolute inset-0 z-0">
        <motion.div
          style={{ scale: bgScale, x: springX, y: springY, opacity: bgOpacity }}
          className="absolute inset-0 w-full h-full"
        >
          <Image
            src="/healthy_life_hero_farm_1778479473339.png"
            alt="Elite Farm Heritage"
            fill
            className="object-cover brightness-[0.5]"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/40 via-transparent to-background" />
        </motion.div>
      </div>

      <div className="container relative z-10 mx-auto px-6 pt-20">
        <div className="grid lg:grid-cols-12 gap-24 items-center">

          {/* Left Column: High-End Typography */}
          <motion.div
            style={{ y: contentY }}
            className="lg:col-span-7 space-y-12"
          >
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-4 px-5 py-2 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-full"
              >
                <div className="relative">
                  <div className="w-2 h-2 rounded-full bg-secondary animate-pulse" />
                  <div className="absolute inset-0 bg-secondary/40 blur-sm rounded-full animate-ping" />
                </div>
                <span className="text-white font-bold tracking-[0.5em] uppercase text-[10px]">
                  Award-Winning Purity
                </span>
              </motion.div>

              <div className="space-y-4">
                <SplitText 
                  text="Uncompromising" 
                  className="font-heading text-7xl md:text-[120px] font-bold text-white leading-[0.8] tracking-tighter" 
                />
                <SplitText 
                  text="Purity." 
                  delay={0.5}
                  className="font-heading text-7xl md:text-[120px] font-bold text-secondary italic drop-shadow-glow leading-[0.8] tracking-tighter" 
                />
              </div>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, delay: 1.2 }}
                className="text-xl md:text-2xl text-white/70 leading-relaxed max-w-xl font-medium tracking-tight"
              >
                Direct from the farm to your door. Experience milk in its most
                honest form—raw, rich, and naturally perfected.
              </motion.p>
            </div>

            {/* Magnetic Interaction Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1, delay: 1.4 }}
              className="flex flex-col sm:flex-row gap-8"
            >
              <Magnetic>
                <Button size="lg" className="relative h-20 px-14 rounded-2xl bg-secondary hover:bg-secondary/90 text-primary font-bold text-xl shadow-2xl overflow-hidden group">
                  <span className="relative z-10 flex items-center gap-3">
                    Join the Club <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
                  </span>
                  <div className="absolute inset-0 bg-linear-to-r from-white/0 via-white/20 to-white/0 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
                </Button>
              </Magnetic>
              
              <Magnetic>
                <Button size="lg" variant="ghost" className="h-20 px-12 rounded-2xl font-bold text-xl border border-white/10 bg-white/5 backdrop-blur-md text-white hover:bg-white/20 transition-all flex items-center gap-4 group">
                  <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:bg-white text-white group-hover:text-primary transition-all">
                    <Play fill="currentColor" size={16} />
                  </div>
                  The Heritage
                </Button>
              </Magnetic>
            </motion.div>
          </motion.div>

          {/* Right Column: 3D Perspective Card */}
          <div className="lg:col-span-5 hidden lg:block perspective-2000">
            <PerspectiveCard className="relative group">
              <div className="absolute inset-0 bg-secondary/10 blur-[150px] rounded-full scale-150" />
              
              <div className="relative bg-white/5 backdrop-blur-[60px] border border-white/10 p-12 rounded-[5rem] shadow-2xl overflow-hidden group-hover:border-secondary/40 transition-colors duration-500">
                <div className="space-y-12">
                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <div className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                      <p className="text-[10px] font-black text-secondary tracking-[0.5em] uppercase">Live Processing</p>
                    </div>
                    <h4 className="text-5xl font-bold font-heading text-white">Batch #A2-94</h4>
                  </div>

                  <div className="grid grid-cols-2 gap-12">
                    <div className="space-y-2">
                      <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Global Purity</p>
                      <motion.p className="text-4xl font-black text-white tabular-nums">
                        {purity}%
                      </motion.p>
                    </div>
                    <div className="space-y-2 text-right">
                      <p className="text-[10px] font-black text-white/30 uppercase tracking-widest">Cold Chain</p>
                      <p className="text-4xl font-black text-secondary tracking-tight">Active</p>
                    </div>
                  </div>

                  {/* Animated Flow Visualization */}
                  <div className="h-3 w-full bg-white/5 rounded-full relative overflow-hidden">
                    <motion.div
                      animate={{ 
                        left: ["-100%", "100%"],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                      className="absolute h-full w-1/2 bg-linear-to-r from-transparent via-secondary to-transparent"
                    />
                  </div>

                  <div className="flex items-center justify-between p-8 bg-white/5 rounded-[3rem] border border-white/10">
                    <div className="flex items-center gap-6">
                      <div className="w-14 h-14 rounded-full bg-secondary flex items-center justify-center text-primary">
                        <TrendingUp size={24} />
                      </div>
                      <div>
                        <p className="text-sm font-bold text-white">Market Value</p>
                        <p className="text-[10px] text-white/40 font-black uppercase tracking-widest">+12.4% Premium</p>
                      </div>
                    </div>
                    <div className="w-3 h-3 rounded-full bg-emerald-500" />
                  </div>
                </div>
              </div>
            </PerspectiveCard>
          </div>

        </div>
      </div>

      {/* Aesthetic Accents */}
      <div className="absolute bottom-12 left-12 hidden lg:flex flex-col items-center gap-10">
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1.5px] h-32 bg-linear-to-b from-secondary to-transparent"
        />
        <span className="text-[10px] font-black tracking-[0.6em] uppercase text-white/20 vertical-text">Excellence</span>
      </div>
    </section>
  );
}

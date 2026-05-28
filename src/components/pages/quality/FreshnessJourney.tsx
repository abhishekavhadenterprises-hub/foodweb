"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { SplitText } from "@/components/ui/motion/SplitText";

export function FreshnessJourney() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
  });

  // Calculate horizontal movement based on scroll
  const x = useTransform(scrollYProgress, [0.3, 0.9], ["0%", "-75%"]);

  const steps = [
    { 
      time: "03:30 AM", 
      title: "Sterile Milking", 
      desc: "Our automated systems ensure the milk never touches human hands, preserving absolute sterile integrity.",
      metric: "0% Bacteria"
    },
    { 
      time: "04:30 AM", 
      title: "Instant Chill", 
      desc: "Milk is rapidly cooled to 4°C within minutes of extraction, halting any microbial growth instantly.",
      metric: "4°C Controlled"
    },
    { 
      time: "07:00 AM", 
      title: "Bio-Audit", 
      desc: "Every batch undergoes a 21-point chemical and biological analysis in our on-site laboratory.",
      metric: "Grade A++"
    },
    { 
      time: "10:00 AM", 
      title: "Cold-Chain Flow", 
      desc: "Bottled in eco-friendly glass and loaded into specialized refrigerated units for same-day delivery.",
      metric: "12h Window"
    }
  ];

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-primary overflow-clip">
      {/* Sticky Container */}
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        <div className="container mx-auto px-6 mb-20 relative z-20">
          <div className="max-w-3xl space-y-4">
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-secondary font-bold tracking-[0.6em] uppercase text-[10px]"
            >
              The 12-Hour Journey
            </motion.h3>
            <SplitText 
              text="Freshness in Constant Motion." 
              className="font-heading text-6xl md:text-[100px] font-bold text-white leading-[0.8] tracking-tighter" 
            />
          </div>
        </div>

        {/* Horizontal Moving Track */}
        <motion.div style={{ x }} className="flex gap-12 px-[10%] relative z-10">
          {steps.map((step, i) => (
            <div 
              key={i}
              className="relative shrink-0 w-[85vw] md:w-[450px]"
            >
              <div className="bg-white/5 backdrop-blur-3xl border border-white/10 p-12 rounded-[60px] space-y-12 h-full hover:bg-white/10 transition-colors group">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <span className="inline-block px-5 py-1.5 rounded-full bg-secondary text-primary font-black text-[10px] uppercase tracking-widest">
                      {step.time}
                    </span>
                    <span className="text-white/20 font-black text-6xl italic group-hover:text-secondary/20 transition-colors">0{i + 1}</span>
                  </div>
                  <h4 className="font-heading text-4xl font-bold text-white tracking-tight leading-none">{step.title}</h4>
                </div>
                
                <p className="text-white/60 text-lg font-medium leading-relaxed">
                  {step.desc}
                </p>

                <div className="pt-8 border-t border-white/10">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-secondary mb-1">Audit Score</p>
                  <p className="text-2xl font-bold text-white">{step.metric}</p>
                </div>

                {/* Animated Line Connection */}
                <div className="absolute top-1/2 -right-12 w-12 h-[1px] bg-linear-to-r from-white/20 to-transparent hidden md:block" />
              </div>
            </div>
          ))}
        </motion.div>

        {/* Background Large Text Decor */}
        <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full text-center pointer-events-none opacity-5">
           <h2 className="text-[30vw] font-black text-white leading-none">JOURNEY</h2>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import { CheckCircle2, Search, ClipboardCheck, Rocket, ChevronRight } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

const steps = [
  { icon: Search, title: "Initial Audit", desc: "Reviewing your distribution capabilities and market alignment." },
  { icon: ClipboardCheck, title: "Agreement", desc: "Legal formalization of our partnership and revenue share model." },
  { icon: CheckCircle2, title: "Integration", desc: "Setting up our cold-chain tech and inventory management in your system." },
  { icon: Rocket, title: "Go Live", desc: "First batch delivery and joint marketing campaign launch." }
];

export function OnboardingRoadmap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  return (
    <section ref={containerRef} className="py-48 bg-primary relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-8 mb-48">
          <div className="space-y-4">
             <motion.p 
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="text-secondary font-bold tracking-[0.5em] uppercase text-[10px]"
             >
               The Path Ahead
             </motion.p>
             <SplitText 
               text="Zero to Partner." 
               className="font-heading text-6xl md:text-[100px] font-bold text-white leading-[0.8] tracking-tighter" 
             />
          </div>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* SVG Vertical Path */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/10 hidden md:block">
            <motion.div 
              style={{ scaleY: pathLength }}
              className="absolute top-0 left-0 w-full bg-secondary origin-top h-full"
            />
          </div>

          <div className="space-y-32">
            {steps.map((step, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.8, delay: 0.2 }}
                viewport={{ once: true }}
                className={`relative flex flex-col md:flex-row items-center gap-12 ${i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"}`}
              >
                {/* Step Content */}
                <div className={`flex-1 space-y-6 ${i % 2 === 0 ? "md:text-right" : "md:text-left"}`}>
                  <h3 className="text-4xl font-bold text-white tracking-tight">{step.title}</h3>
                  <p className="text-xl text-white/60 leading-relaxed font-medium">
                    {step.desc}
                  </p>
                </div>

                {/* Center Icon */}
                <div className="relative z-10 w-24 h-24 rounded-full bg-secondary text-primary flex items-center justify-center shadow-[0_0_50px_rgba(240,187,80,0.3)]">
                  <step.icon size={36} />
                </div>

                {/* Spacer */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute -top-1/4 -left-1/4 w-[800px] h-[800px] bg-white/5 blur-[120px] rounded-full" />
    </section>
  );
}

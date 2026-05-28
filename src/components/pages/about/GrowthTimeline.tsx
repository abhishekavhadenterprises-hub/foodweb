"use client";

import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";
import { SplitText } from "@/components/ui/motion/SplitText";

export function GrowthTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  const pathLength = useSpring(scrollYProgress, { stiffness: 100, damping: 30 });

  const milestones = [
    { year: "2020", title: "The Inception", desc: "Started with 10 cows and a vision to eliminate milk adulteration in our local district." },
    { year: "2021", title: "Cold Chain Deployment", desc: "Implemented our proprietary instant-chilling system, reducing processing time by 60%." },
    { year: "2022", title: "Direct Hub Network", desc: "Expanded to 50+ partner farms, ensuring direct sourcing without any middlemen." },
    { year: "2023", title: "Purity Tech Rollout", desc: "Launched live lab reports and blockchain-verified traceability for every bottle." },
    { year: "2024", title: "Statewide Expansion", desc: "Now serving 5,000+ families with a fleet of 20+ specialized cold-chain vehicles." }
  ];

  return (
    <section ref={containerRef} className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-32 space-y-4">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
          >
            Our Journey
          </motion.h3>
          <SplitText 
            text="The Evolution of Purity." 
            className="font-heading text-5xl md:text-8xl font-bold text-foreground leading-[1] tracking-tighter" 
          />
        </div>

        <div className="relative max-w-5xl mx-auto">
          {/* SVG Progress Line */}
          <div className="absolute left-0 md:left-1/2 top-0 bottom-0 w-[2px] bg-muted -translate-x-1/2">
            <motion.div 
              style={{ scaleY: pathLength, originY: 0 }}
              className="absolute inset-0 bg-primary shadow-[0_0_15px_rgba(var(--primary),0.5)]" 
            />
          </div>

          <div className="space-y-24 md:space-y-48">
            {milestones.map((item, i) => (
              <motion.div 
                key={i}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ margin: "-100px" }}
                transition={{ duration: 0.8 }}
                className={`relative flex flex-col md:flex-row items-center gap-12 md:gap-24 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}
              >
                {/* Year Badge */}
                <div className="absolute left-0 md:left-1/2 top-0 -translate-x-1/2 -translate-y-12 z-10">
                  <motion.div 
                    whileInView={{ scale: [0, 1.2, 1] }}
                    className="w-20 h-20 rounded-full bg-background border-4 border-primary flex items-center justify-center shadow-xl"
                  >
                    <span className="text-xl font-black text-primary">{item.year}</span>
                  </motion.div>
                </div>

                <div className="flex-1 space-y-4 text-center md:text-left">
                  <h4 className="text-3xl md:text-5xl font-bold text-foreground tracking-tight">{item.title}</h4>
                  <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                    {item.desc}
                  </p>
                </div>
                <div className="flex-1 hidden md:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

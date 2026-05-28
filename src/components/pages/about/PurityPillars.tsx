"use client";

import { motion } from "motion/react";
import { Shield, Zap, Heart, Search } from "lucide-react";
import { PerspectiveCard } from "@/components/ui/motion/PerspectiveCard";
import { SplitText } from "@/components/ui/motion/SplitText";

export function PurityPillars() {
  const pillars = [
    {
      icon: Shield,
      title: "Untouched by Adulterants",
      desc: "Our milk goes through 21+ rigorous tests to ensure zero preservatives, chemicals, or additives.",
      color: "from-blue-500/20 to-primary/10"
    },
    {
      icon: Zap,
      title: "Cold Chain Mastery",
      desc: "From farm to fridge, we maintain a strict 4°C environment to preserve natural nutrients and taste.",
      color: "from-amber-500/20 to-primary/10"
    },
    {
      icon: Heart,
      title: "Cattle Wellbeing",
      desc: "Happy cows produce better milk. We ensure stress-free living, organic feed, and regular health audits.",
      color: "from-emerald-500/20 to-primary/10"
    },
    {
      icon: Search,
      title: "Complete Traceability",
      desc: "Scan your batch code to see the farm, the milking time, and the complete lab report of your milk.",
      color: "from-purple-500/20 to-primary/10"
    }
  ];

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24 space-y-4">
          <motion.h3 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
          >
            The Gold Standard
          </motion.h3>
          <SplitText 
            text="The Four Pillars of Uncompromising Purity." 
            className="font-heading text-5xl md:text-7xl font-bold text-foreground leading-[1] tracking-tighter" 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {pillars.map((pillar, i) => (
            <PerspectiveCard key={i} className="group h-full">
              <div className={`relative h-full bg-linear-to-br ${pillar.color} backdrop-blur-3xl border border-white/20 p-12 rounded-[50px] overflow-hidden shadow-2xl transition-all duration-500 hover:border-primary/30 group-hover:shadow-primary/5`}>
                <div className="absolute top-0 right-0 p-10 opacity-10 group-hover:opacity-20 transition-opacity">
                  <pillar.icon size={120} strokeWidth={1} />
                </div>
                
                <div className="relative z-10 space-y-8">
                  <div className="w-16 h-16 rounded-2xl bg-white/10 text-primary flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <pillar.icon size={32} />
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-heading text-3xl font-bold text-foreground tracking-tight">{pillar.title}</h4>
                    <p className="text-muted-foreground font-medium leading-relaxed text-lg">
                      {pillar.desc}
                    </p>
                  </div>
                  <div className="pt-4 flex items-center gap-4 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <div className="h-[1px] flex-1 bg-primary/20" />
                    <span className="text-[10px] font-black uppercase tracking-widest text-primary">Certified Pillar</span>
                  </div>
                </div>
              </div>
            </PerspectiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}

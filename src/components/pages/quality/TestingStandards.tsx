"use client";

import { motion } from "motion/react";
import { ShieldCheck, FlaskConical, Beaker, ClipboardCheck } from "lucide-react";
import { PerspectiveCard } from "@/components/ui/motion/PerspectiveCard";
import { SplitText } from "@/components/ui/motion/SplitText";

export function TestingStandards() {
  const tests = [
    { 
      icon: ShieldCheck, 
      title: "Antibiotic Residue", 
      desc: "Instant testing for 32 different antibiotic residues before milk enters processing.",
      color: "from-blue-500/20 to-primary/10"
    },
    { 
      icon: FlaskConical, 
      title: "Aflatoxin M1", 
      desc: "Strict verification to ensure zero fungal toxins, maintaining global safety standards.",
      color: "from-amber-500/20 to-primary/10"
    },
    { 
      icon: Beaker, 
      title: "Fat & SNF Analysis", 
      desc: "Precise measurement to guarantee the natural richness and nutritional density.",
      color: "from-emerald-500/20 to-primary/10"
    },
    { 
      icon: ClipboardCheck, 
      title: "Adulteration Panel", 
      desc: "Full-spectrum testing for urea, starch, detergents, and other external additives.",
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
            className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
          >
            The Protocol
          </motion.h3>
          <SplitText 
            text="21-Point Laboratory Verification." 
            className="font-heading text-5xl md:text-8xl font-bold text-foreground leading-[0.95] tracking-tighter" 
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {tests.map((test, i) => (
            <PerspectiveCard key={i} className="group h-full">
              <div className={`relative h-full bg-linear-to-br ${test.color} backdrop-blur-3xl border border-white/20 p-10 rounded-[50px] flex flex-col justify-between overflow-hidden shadow-2xl transition-all duration-500 hover:border-primary/30`}>
                <div className="space-y-8">
                  <div className="w-16 h-16 rounded-2xl bg-white text-primary flex items-center justify-center shadow-lg group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <test.icon size={28} />
                  </div>
                  <div className="space-y-4">
                    <h4 className="font-heading text-2xl font-bold text-foreground tracking-tight leading-tight">{test.title}</h4>
                    <p className="text-muted-foreground font-medium leading-relaxed">
                      {test.desc}
                    </p>
                  </div>
                </div>
                <div className="pt-8 opacity-0 group-hover:opacity-100 transition-opacity">
                  <div className="w-12 h-[2px] bg-primary rounded-full" />
                </div>
              </div>
            </PerspectiveCard>
          ))}
        </div>
      </div>
    </section>
  );
}

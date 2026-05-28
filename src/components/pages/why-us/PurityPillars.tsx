"use client";

import { motion } from "motion/react";
import { Shield, Sparkles, Sprout, Database } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import { PerspectiveCard } from "@/components/ui/motion/PerspectiveCard";

const pillars = [
  { 
    icon: Sprout, 
    title: "Eco-Heritage", 
    desc: "Merging centuries of farm wisdom with modern ecological sustainability.",
    color: "bg-emerald-500"
  },
  { 
    icon: Database, 
    title: "Data Purity", 
    desc: "Real-time chemical analysis tracking for every batch in our system.",
    color: "bg-blue-500"
  },
  { 
    icon: Shield, 
    title: "Zero-Risk Protocol", 
    desc: "Absolute elimination of heavy metals, pesticides, and adulterants.",
    color: "bg-amber-500"
  },
  { 
    icon: Sparkles, 
    title: "Connoisseur Grade", 
    desc: "Curated for those who demand the finest nutritional profile in dairy.",
    color: "bg-purple-500"
  }
];

export function PurityPillars() {
  return (
    <section className="py-48 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-end justify-between gap-12 mb-32">
          <div className="space-y-6">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
            >
              Our Foundation
            </motion.p>
            <SplitText 
              text="Purity Pillars." 
              className="font-heading text-6xl md:text-[100px] font-bold text-foreground leading-[0.8] tracking-tighter" 
            />
          </div>
          <p className="text-2xl text-muted-foreground font-medium max-w-sm mb-4">
            The four architectural elements that define our standard of excellence.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {pillars.map((pillar, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <PerspectiveCard className="h-full">
                <div className="group relative p-10 bg-white border border-border rounded-[40px] h-full flex flex-col justify-between hover:shadow-2xl transition-all duration-500">
                   <div className="space-y-8">
                      <div className={`w-14 h-14 rounded-2xl ${pillar.color} text-white flex items-center justify-center shadow-lg group-hover:rotate-12 transition-transform`}>
                         <pillar.icon size={28} />
                      </div>
                      <div className="space-y-4">
                         <h3 className="text-2xl font-bold tracking-tight text-foreground">{pillar.title}</h3>
                         <p className="text-muted-foreground leading-relaxed font-medium">
                           {pillar.desc}
                         </p>
                      </div>
                   </div>
                </div>
              </PerspectiveCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

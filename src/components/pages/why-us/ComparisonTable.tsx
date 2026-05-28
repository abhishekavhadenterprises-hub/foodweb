"use client";

import { motion } from "motion/react";
import { Check, X, ShieldCheck, HelpCircle } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

const comparison = [
  { feature: "24-Point Lab Testing", us: true, others: false },
  { feature: "Farm-to-Door (4 Hours)", us: true, others: false },
  { feature: "Zero-Antibiotic Guarantee", us: true, others: false },
  { feature: "Real-time Cold Chain Tracking", us: true, others: "Rarely" },
  { feature: "Glass Bottle Packaging", us: true, others: "Optional" },
  { feature: "Direct-from-Farm Heritage", us: true, others: "Aggregated" }
];

export function ComparisonTable() {
  return (
    <section className="py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-8 mb-32">
          <div className="space-y-4">
             <motion.p 
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
             >
               Direct Parity
             </motion.p>
             <SplitText 
               text="The Comparison." 
               className="font-heading text-6xl md:text-[100px] font-bold text-foreground leading-[0.8] tracking-tighter" 
             />
          </div>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="grid grid-cols-12 gap-8 mb-12 px-12">
             <div className="col-span-6 md:col-span-8">
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Core Attribute</span>
             </div>
             <div className="col-span-3 md:col-span-2 text-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-primary">Healthy Life</span>
             </div>
             <div className="col-span-3 md:col-span-2 text-center">
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Industry Avg.</span>
             </div>
          </div>

          <div className="space-y-4">
            {comparison.map((item, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="grid grid-cols-12 gap-8 items-center p-12 bg-muted/30 rounded-[40px] border border-border group hover:bg-white hover:shadow-xl transition-all duration-500"
              >
                 <div className="col-span-6 md:col-span-8">
                    <p className="text-xl md:text-2xl font-bold text-foreground group-hover:text-primary transition-colors">{item.feature}</p>
                 </div>
                 <div className="col-span-3 md:col-span-2 flex justify-center">
                    {item.us === true ? (
                      <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-lg">
                         <Check size={24} />
                      </div>
                    ) : (
                      <span className="text-lg font-bold text-primary">{item.us}</span>
                    )}
                 </div>
                 <div className="col-span-3 md:col-span-2 flex justify-center">
                    {item.others === false ? (
                      <div className="w-12 h-12 bg-muted text-muted-foreground/40 rounded-full flex items-center justify-center">
                         <X size={24} />
                      </div>
                    ) : (
                      <span className="text-lg font-bold text-muted-foreground/40 italic">{item.others}</span>
                    )}
                 </div>
              </motion.div>
            ))}
          </div>

          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="mt-16 flex items-center justify-center gap-4 text-muted-foreground font-medium italic"
          >
             <HelpCircle size={18} />
             <p>Data based on Q3 2024 independent industry audits.</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import { Zap, ShieldCheck, Heart, Leaf, Microscope, ThermometerSnowflake } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

const highlights = [
  { icon: Leaf, title: "100% Organic Fodder", desc: "Our cattle graze on pesticide-free, nutritionally optimized greens grown on our own estates." },
  { icon: Microscope, title: "Advanced Lab Testing", desc: "Every batch undergoes 24 unique chemical and biological tests before dispatch." },
  { icon: ThermometerSnowflake, title: "Hyper Cold Chain", desc: "Maintained at a strict 4°C from the moment of milking until it reaches your doorstep." },
  { icon: ShieldCheck, title: "Zero Antibiotics", desc: "We prioritize natural wellness, ensuring no hormonal or antibiotic residues ever enter our supply." }
];

export function QuickHighlights() {
  return (
    <section className="py-48 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-32 space-y-8">
           <div className="space-y-4">
             <motion.p 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
             >
               The Difference
             </motion.p>
             <SplitText 
               text="Beyond The Ordinary." 
               className="font-heading text-6xl md:text-[100px] font-bold text-foreground leading-[0.8] tracking-tighter" 
             />
           </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {highlights.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative p-12 bg-white border border-border rounded-[60px] hover:shadow-2xl transition-all duration-500 overflow-hidden"
            >
               {/* Animated Background Icon */}
               <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:scale-150 group-hover:-rotate-12 transition-transform duration-1000">
                  <item.icon size={200} />
               </div>

               <div className="flex flex-col md:flex-row items-start gap-10 relative z-10">
                  <Magnetic>
                     <div className="w-20 h-20 rounded-3xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                        <item.icon size={36} />
                     </div>
                  </Magnetic>
                  <div className="space-y-4">
                     <h3 className="text-3xl font-bold tracking-tight text-foreground">{item.title}</h3>
                     <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                       {item.desc}
                     </p>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

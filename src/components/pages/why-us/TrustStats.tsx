"use client";

import { motion } from "motion/react";
import { Users, Star, Truck, ShieldCheck } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

const stats = [
  { label: "Active Subscribers", val: "50,000+", icon: Users },
  { label: "User Satisfaction", val: "4.9/5", icon: Star },
  { label: "Tests Per Batch", val: "24", icon: ShieldCheck },
  { label: "Delivery Fleet", val: "150+", icon: Truck }
];

export function TrustStats() {
  return (
    <section className="py-48 bg-primary relative overflow-hidden">
      {/* Dynamic Background Accents */}
      <div className="absolute inset-0 opacity-10">
         <div className="absolute top-0 left-0 w-[800px] h-[800px] bg-white blur-[120px] rounded-full -translate-x-1/2 -translate-y-1/2" />
         <div className="absolute bottom-0 right-0 w-[600px] h-[600px] bg-secondary blur-[100px] rounded-full translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center space-y-8 mb-32">
           <motion.p 
             initial={{ opacity: 0, scale: 0.8 }}
             whileInView={{ opacity: 1, scale: 1 }}
             className="text-secondary font-bold tracking-[0.5em] uppercase text-[10px]"
           >
             The Proof
           </motion.p>
           <SplitText 
             text="Purity in Numbers." 
             className="font-heading text-6xl md:text-[100px] font-bold text-white leading-[0.8] tracking-tighter" 
           />
        </div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-24">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="text-center space-y-6"
            >
               <div className="w-16 h-16 bg-white/10 rounded-2xl flex items-center justify-center text-secondary mx-auto border border-white/10">
                  <stat.icon size={32} />
               </div>
               <div className="space-y-2">
                  <p className="text-5xl md:text-7xl font-black text-white tracking-tighter tabular-nums">
                    {stat.val}
                  </p>
                  <p className="text-[11px] font-black uppercase tracking-[0.4em] text-white/40">
                    {stat.label}
                  </p>
               </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

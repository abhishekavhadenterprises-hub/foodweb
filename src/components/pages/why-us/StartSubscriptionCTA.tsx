"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";
import Link from "next/link";

export function StartSubscriptionCTA() {
  return (
    <section className="py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative p-16 md:p-32 bg-primary rounded-[80px] overflow-hidden text-center space-y-16 shadow-[0_40px_100px_-20px_rgba(10,54,34,0.3)]"
        >
           {/* Animated Mesh Background */}
           <div className="absolute inset-0 z-0 opacity-20">
              <motion.div 
                animate={{ 
                  scale: [1, 1.2, 1],
                  rotate: [0, 90, 0],
                  x: [0, 50, 0]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute -top-1/2 -left-1/2 w-full h-full bg-white blur-[120px] rounded-full"
              />
              <motion.div 
                animate={{ 
                  scale: [1, 1.3, 1],
                  rotate: [90, 0, 90],
                  x: [0, -50, 0]
                }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute -bottom-1/2 -right-1/2 w-full h-full bg-secondary blur-[100px] rounded-full"
              />
           </div>

           <div className="space-y-8 relative z-10">
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 border border-white/20 rounded-full text-white mx-auto"
              >
                 <Sparkles size={16} className="text-secondary" />
                 <span className="text-[10px] font-black uppercase tracking-[0.5em]">Limitless Purity</span>
              </motion.div>
              <SplitText 
                text="Experience The Elite." 
                className="font-heading text-6xl md:text-[100px] font-bold text-white leading-[0.8] tracking-tighter" 
              />
              <p className="text-2xl text-white/60 max-w-2xl mx-auto font-medium">
                Switch to a dairy experience that honors your health and respects the farm. 
                Deliveries start at 4:00 AM daily.
              </p>
           </div>

           <div className="flex flex-col items-center gap-12 relative z-10">
              <Magnetic>
                 <Button asChild size="lg" className="h-28 px-20 rounded-[2.5rem] bg-secondary text-primary hover:bg-secondary/90 font-black text-3xl shadow-2xl group transition-all">
                    <Link href="/subscribe" className="flex items-center gap-4">
                       Get Started Now <ArrowRight size={32} className="group-hover:translate-x-2 transition-transform" />
                    </Link>
                 </Button>
              </Magnetic>

              <div className="flex flex-wrap items-center justify-center gap-12 text-white/40">
                 {[
                   "Cancel Anytime", "Zero Delivery Fees", "Glass Bottle Refills"
                 ].map((perk, i) => (
                   <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 size={18} className="text-secondary" />
                      <span className="text-[11px] font-black uppercase tracking-widest">{perk}</span>
                   </div>
                 ))}
              </div>
           </div>
        </motion.div>
      </div>
    </section>
  );
}

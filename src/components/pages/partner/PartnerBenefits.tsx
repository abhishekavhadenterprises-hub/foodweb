"use client";

import { motion } from "motion/react";
import { TrendingUp, ShieldCheck, Zap, BarChart3, Clock, HeartHandshake } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

const benefits = [
  { icon: TrendingUp, title: "High Margins", desc: "Premium positioning allows for industry-leading profit margins for our partners." },
  { icon: ShieldCheck, title: "Exclusive Territory", desc: "Gain market dominance with protected geographic or channel exclusivity." },
  { icon: Zap, title: "Cold-Chain Tech", desc: "Leverage our proprietary real-time monitoring and logistics infrastructure." },
  { icon: BarChart3, title: "Data Insights", desc: "Access weekly performance analytics and consumer behavior reports." },
  { icon: Clock, title: "Just-In-Time", desc: "Zero-wastage inventory management with 24/7 replenishment support." },
  { icon: HeartHandshake, title: "Brand Equity", desc: "Instant trust with our 'Award-Winning Purity' seal of excellence." }
];

export function PartnerBenefits() {
  return (
    <section className="py-48 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center space-y-12 mb-32">
          <div className="space-y-4">
             <motion.p 
               initial={{ opacity: 0, scale: 0.8 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
             >
               The Value Prop
             </motion.p>
             <SplitText 
               text="Unfair Advantage." 
               className="font-heading text-6xl md:text-[120px] font-bold text-foreground leading-[0.8] tracking-tighter" 
             />
          </div>
          <p className="text-xl text-muted-foreground font-medium max-w-xl mx-auto">
            Why the most successful businesses choose to align with Healthy Life.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <div className="group relative p-12 bg-white border border-border rounded-[50px] hover:shadow-2xl transition-all duration-500 overflow-hidden">
                 {/* Decorative Background Icon */}
                 <div className="absolute -bottom-10 -right-10 opacity-[0.03] group-hover:scale-150 group-hover:-rotate-12 transition-transform duration-1000">
                    <benefit.icon size={200} />
                 </div>

                 <div className="space-y-8 relative z-10">
                    <Magnetic>
                       <div className="w-16 h-16 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-colors duration-500">
                          <benefit.icon size={32} />
                       </div>
                    </Magnetic>
                    <div className="space-y-4">
                       <h3 className="text-3xl font-bold tracking-tight text-foreground">{benefit.title}</h3>
                       <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                         {benefit.desc}
                       </p>
                    </div>
                 </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

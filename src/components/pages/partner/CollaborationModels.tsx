"use client";

import { motion } from "motion/react";
import { Store, Building2, Truck, ShoppingBag, ArrowUpRight } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import { PerspectiveCard } from "@/components/ui/motion/PerspectiveCard";

const models = [
  {
    icon: Store,
    title: "Retail Outlets",
    desc: "Stock our premium dairy line in your organic or high-end retail store. Full inventory support provided.",
    color: "bg-emerald-500"
  },
  {
    icon: Building2,
    title: "Corporate Supply",
    desc: "Elevate your workplace wellness with daily delivery of farm-fresh milk and snacks for your employees.",
    color: "bg-blue-500"
  },
  {
    icon: Truck,
    title: "Distribution Hubs",
    desc: "Partner with us to manage logistics and distribution in new territories with our proven cold-chain tech.",
    color: "bg-amber-500"
  },
  {
    icon: ShoppingBag,
    title: "E-Commerce",
    desc: "Integrate our subscription model into your lifestyle platform or health-focused marketplace.",
    color: "bg-purple-500"
  }
];

export function CollaborationModels() {
  return (
    <section className="py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-32 space-y-8">
          <div className="space-y-4">
             <motion.p 
               initial={{ opacity: 0, x: -20 }}
               whileInView={{ opacity: 1, x: 0 }}
               className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
             >
               Synergy & Growth
             </motion.p>
             <SplitText 
               text="Partnership Models." 
               className="font-heading text-6xl md:text-[100px] font-bold text-foreground leading-[0.8] tracking-tighter" 
             />
          </div>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            className="text-2xl text-muted-foreground leading-relaxed font-medium"
          >
            We offer diverse collaboration frameworks designed to scale with your business goals.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {models.map((model, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <PerspectiveCard className="h-full">
                <div className="group relative p-12 bg-muted/30 border border-border rounded-[60px] h-full flex flex-col justify-between hover:bg-white hover:shadow-2xl transition-all duration-500">
                   <div className="space-y-12">
                      <div className="flex items-center justify-between">
                         <div className={`w-20 h-20 rounded-3xl ${model.color} text-white flex items-center justify-center shadow-lg group-hover:rotate-6 transition-transform duration-500`}>
                            <model.icon size={36} />
                         </div>
                         <ArrowUpRight className="text-muted-foreground group-hover:text-primary transition-colors" size={32} />
                      </div>
                      <div className="space-y-4">
                         <h3 className="text-4xl font-bold tracking-tight text-foreground">{model.title}</h3>
                         <p className="text-xl text-muted-foreground leading-relaxed font-medium">
                           {model.desc}
                         </p>
                      </div>
                   </div>

                   <div className="mt-12 pt-12 border-t border-border flex gap-8">
                      <div className="flex flex-col">
                         <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Profit Margin</span>
                         <span className="text-xl font-bold text-foreground">High-Yield</span>
                      </div>
                      <div className="flex flex-col">
                         <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Onboarding</span>
                         <span className="text-xl font-bold text-foreground">7 Days</span>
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

"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { CheckCircle2, Heart } from "lucide-react";

export function CommunityImpact() {
  const impacts = [
    "Fair and consistent pricing",
    "Stable demand for produce",
    "Better cattle care support",
    "Strengthened rural livelihoods"
  ];

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="relative h-[600px] rounded-[80px] overflow-hidden shadow-[0_48px_80px_-16px_rgba(0,0,0,0.1)] group"
          >
            <Image 
              src="/dairy_product_categories_1778479753047.png" 
              alt="Farmer Partnership" 
              fill 
              className="object-cover group-hover:scale-105 transition-transform duration-[2s]" 
            />
            <div className="absolute inset-0 bg-linear-to-t from-primary/40 via-transparent to-transparent" />
            
            <div className="absolute bottom-12 left-12 right-12 bg-white/10 backdrop-blur-xl border border-white/20 p-8 rounded-[40px]">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-primary">
                  <Heart size={20} fill="currentColor" />
                </div>
                <p className="text-white font-bold tracking-tight">Farmer-First Network</p>
              </div>
              <p className="text-white/80 text-sm leading-relaxed">
                Empowering over 200+ local families through direct-to-consumer partnerships.
              </p>
            </div>
          </motion.div>

          <div className="space-y-12">
            <div className="space-y-6">
              <motion.h3 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
              >
                Beyond The Bottle
              </motion.h3>
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="font-heading text-5xl md:text-7xl font-bold text-foreground leading-[1.1] tracking-tighter"
              >
                Empowering Our <br />
                <span className="italic text-primary">Farming</span> Families.
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-xl text-muted-foreground leading-relaxed font-medium"
              >
                Healthy Life is more than just a dairy brand — it is a network of farming families. 
                By removing middlemen, we create a system that benefits everyone.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {impacts.map((item, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + (i * 0.1) }}
                  className="flex items-center gap-4 bg-muted/30 p-6 rounded-3xl border border-border group hover:border-primary transition-colors"
                >
                  <div className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                    <CheckCircle2 size={16} />
                  </div>
                  <span className="text-sm font-bold text-foreground">{item}</span>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

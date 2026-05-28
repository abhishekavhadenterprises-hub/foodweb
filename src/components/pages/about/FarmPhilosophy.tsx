"use client";

import { motion } from "motion/react";
import { Heart, Leaf, Award, Microscope } from "lucide-react";

export function FarmPhilosophy() {
  const ethos = [
    { icon: Leaf, title: "Ethical Sourcing", desc: "Sourced only from trusted farmers who share our heritage values." },
    { icon: Heart, title: "Cattle Welfare", desc: "Stress-free environments with ample space and round-the-clock care." },
    { icon: Award, title: "Natural Fodder", desc: "Organic nutrition with zero chemical additives or hormonal enhancers." },
    { icon: Microscope, title: "Health Analytics", desc: "Predictive veterinary care and continuous health monitoring systems." },
  ];

  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-20 gap-8">
          <div className="space-y-6 max-w-2xl">
            <motion.h3 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
            >
              Our Ethos
            </motion.h3>
            <motion.h2 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="font-heading text-5xl md:text-7xl font-bold text-foreground leading-tight tracking-tighter"
            >
              Stress-Free Cows, <br />
              <span className="italic text-primary">Superior</span> Milk.
            </motion.h2>
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-lg text-muted-foreground font-medium max-w-sm mb-2"
          >
            We believe that the quality of milk is a direct reflection of the life the animal leads. 
            Compassion is our primary technology.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {ethos.map((item, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="p-10 bg-muted/20 rounded-[50px] border border-border group hover:bg-white hover:shadow-2xl hover:shadow-primary/5 transition-all duration-500 space-y-8"
            >
              <div className="w-16 h-16 rounded-2xl bg-white text-primary flex items-center justify-center shadow-sm group-hover:bg-primary group-hover:text-white transition-all duration-500">
                <item.icon size={32} />
              </div>
              <div className="space-y-4">
                <h4 className="font-heading text-2xl font-bold text-foreground tracking-tight">{item.title}</h4>
                <p className="text-muted-foreground font-medium leading-relaxed">{item.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

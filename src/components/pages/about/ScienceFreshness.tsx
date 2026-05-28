"use client";

import { motion } from "motion/react";
import Image from "next/image";
import { Thermometer, Zap, Beaker, Truck } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

export function ScienceFreshness() {
  const features = [
    { icon: Thermometer, label: "4°C Controlled", val: "Optimal Temp" },
    { icon: Zap, label: "Instant Chill", val: "Microbial Control" },
    { icon: Beaker, label: "Lab Tested", val: "7-Stage Analysis" },
    { icon: Truck, label: "Express Flow", val: "Under 12 Hours" }
  ];

  return (
    <section className="py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          
          <div className="relative">
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1 }}
              className="relative aspect-square rounded-[60px] overflow-hidden shadow-2xl"
            >
              <Image 
                src="/fresh_milk_pour_png_1778576685117.png" 
                alt="Science of Freshness" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-tr from-primary/40 to-transparent" />
            </motion.div>

            {/* Floating Info Cards */}
            <motion.div 
              animate={{ 
                y: [0, -20, 0],
                rotate: [0, 1, 0]
              }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 top-1/4 bg-white/80 backdrop-blur-xl p-8 rounded-3xl border border-white/60 shadow-2xl hidden md:block"
            >
              <p className="text-[10px] font-black uppercase tracking-widest text-primary mb-2">Live Status</p>
              <p className="text-2xl font-bold text-foreground tracking-tight">Cold Chain Active</p>
              <div className="flex gap-2 mt-4">
                {[1,2,3,4,5].map(i => (
                  <div key={i} className="w-1.5 h-6 bg-primary/20 rounded-full overflow-hidden">
                    <motion.div 
                      animate={{ height: ["20%", "100%", "20%"] }}
                      transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.1 }}
                      className="w-full bg-primary"
                    />
                  </div>
                ))}
              </div>
            </motion.div>
          </div>

          <div className="space-y-12">
            <div className="space-y-6">
              <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px]">The Process</p>
              <SplitText 
                text="Precision Meet Freshness." 
                className="font-heading text-5xl md:text-6xl font-bold text-foreground leading-[1.1] tracking-tighter" 
              />
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xl text-muted-foreground font-medium leading-relaxed max-w-xl"
              >
                We've combined dairy science with advanced logistics to create a cold chain 
                that never breaks. From milking to your doorstep, every second is optimized 
                to preserve nutrition and taste.
              </motion.p>
            </div>

            <div className="grid grid-cols-2 gap-8">
              {features.map((f, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 + 1 }}
                  className="space-y-3"
                >
                  <motion.div 
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className="w-12 h-12 rounded-2xl bg-primary/5 text-primary flex items-center justify-center"
                  >
                    <f.icon size={24} />
                  </motion.div>
                  <div>
                    <p className="text-sm font-bold text-foreground">{f.label}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">{f.val}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { MapPin, Calendar } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

export function VisitUs() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      {/* Decorative background element */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 -skew-x-12 translate-x-1/2" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl mx-auto bg-muted/20 rounded-[60px] p-12 md:p-24 border border-border flex flex-col lg:flex-row gap-20 items-center">
          
          <div className="flex-1 space-y-10">
            <div className="space-y-6">
              <p className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]">Transparency</p>
              <SplitText 
                text="Experience the Magic Firsthand." 
                className="font-heading text-5xl md:text-7xl font-bold text-foreground leading-[1.1] tracking-tighter" 
              />
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="text-xl text-muted-foreground font-medium leading-relaxed"
              >
                We believe in complete transparency. Visit our farm in Sinnar, Nashik, to see how 
                purity is maintained from sourcing to processing.
              </motion.p>
            </div>

            <div className="flex flex-col sm:flex-row gap-6">
              <Magnetic>
                <Button size="lg" className="h-20 px-12 rounded-2xl bg-primary text-white font-bold text-xl shadow-2xl transition-all group">
                  <Calendar className="mr-3 w-6 h-6" />
                  Schedule Visit
                </Button>
              </Magnetic>
              <div className="flex items-center gap-4 px-8">
                <div className="w-12 h-12 rounded-full bg-primary/10 text-primary flex items-center justify-center">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-sm font-bold text-foreground">Sinnar, Nashik</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Primary Facility</p>
                </div>
              </div>
            </div>
          </div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="flex-1 w-full"
          >
            <div className="aspect-video lg:aspect-square bg-muted rounded-[50px] border border-border overflow-hidden relative group">
               <div className="absolute inset-0 bg-primary/5 flex items-center justify-center">
                 <p className="text-primary/10 font-black text-9xl uppercase rotate-12 select-none">Farm</p>
               </div>
               <motion.div 
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 1 }}
                  className="absolute inset-0 bg-linear-to-t from-background/20 via-transparent to-transparent" 
               />
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

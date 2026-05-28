"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { FileText, ArrowRight } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

export function TransparencyVisit() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="bg-muted/30 p-12 md:p-32 rounded-[80px] border border-border flex flex-col lg:flex-row items-center gap-24 relative overflow-hidden">
          {/* Background Highlight */}
          <div className="absolute -top-1/2 -right-1/4 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full" />
          
          <div className="space-y-10 flex-1 relative z-10 text-center lg:text-left">
            <div className="space-y-6">
              <p className="text-primary font-bold tracking-[0.4em] uppercase text-[10px]">Open Door Policy</p>
              <SplitText 
                text="Radical Transparency." 
                className="font-heading text-5xl md:text-8xl font-bold text-foreground leading-[1] tracking-tighter" 
              />
              <motion.p 
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-xl text-muted-foreground leading-relaxed font-medium max-w-xl mx-auto lg:mx-0"
              >
                We have nothing to hide. From farm visits to daily batch reports, we invite you 
                to audit our purity journey yourself.
              </motion.p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row gap-8 w-full lg:w-auto shrink-0 relative z-10">
            <Magnetic>
              <Button size="lg" className="h-24 px-14 rounded-3xl bg-primary text-white font-bold text-2xl shadow-2xl transition-all group">
                Schedule Visit
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
            </Magnetic>
            <Magnetic>
              <Button size="lg" variant="outline" className="h-24 px-14 rounded-3xl border-primary text-primary font-bold text-2xl hover:bg-primary/5 transition-all flex gap-4">
                <FileText size={28} />
                Batch Report
              </Button>
            </Magnetic>
          </div>
        </div>
      </div>
    </section>
  );
}

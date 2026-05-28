"use client";

import { motion } from "motion/react";
import { SplitText } from "@/components/ui/motion/SplitText";
import { Sparkles, MessageCircle, HelpCircle } from "lucide-react";

export function ContactHero() {
  return (
    <section className="relative h-[70vh] min-h-[600px] flex items-center overflow-hidden bg-background">
      {/* Dynamic Background Accents */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <motion.div 
          animate={{ 
            rotate: [0, 360],
            scale: [1, 1.2, 1],
            x: [0, 50, 0],
            y: [0, -30, 0]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute -top-[20%] -right-[10%] w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full"
        />
        <motion.div 
          animate={{ 
            rotate: [360, 0],
            scale: [1, 1.3, 1],
            x: [0, -50, 0],
            y: [0, 30, 0]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute -bottom-[20%] -left-[10%] w-[600px] h-[600px] bg-secondary/5 blur-[100px] rounded-full"
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-5xl mx-auto space-y-12">
          
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-4 px-6 py-2 bg-primary/5 rounded-full text-primary mx-auto"
            >
              <Sparkles size={16} />
              <span className="font-bold tracking-[0.5em] uppercase text-[10px]">Elite Concierge</span>
            </motion.div>

            <div className="space-y-4">
              <SplitText 
                text="The Art of" 
                className="font-heading text-6xl md:text-[120px] font-bold text-foreground leading-[0.8] tracking-tighter" 
              />
              <SplitText 
                text="Connection." 
                delay={0.5}
                className="font-heading text-6xl md:text-[120px] font-bold text-primary italic leading-[0.8] tracking-tighter" 
              />
            </div>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-2xl md:text-3xl text-muted-foreground leading-relaxed max-w-3xl mx-auto font-medium tracking-tight"
          >
            Whether it's a technical inquiry or a simple note of appreciation, 
            our team treats every dialogue as a priority.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5 }}
            className="flex items-center justify-center gap-12 pt-12"
          >
             <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                   <MessageCircle size={24} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Live Chat</span>
             </div>
             <div className="flex flex-col items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-muted flex items-center justify-center text-muted-foreground">
                   <HelpCircle size={24} />
                </div>
                <span className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">Help Center</span>
             </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

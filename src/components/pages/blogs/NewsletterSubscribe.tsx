"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Send, Mail } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

export function NewsletterSubscribe() {
  return (
    <section className="py-48 bg-muted/30 relative overflow-hidden">
      {/* Animated Background Mesh */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          animate={{ 
            background: [
              "radial-gradient(circle at 20% 20%, var(--primary-low-opacity) 0%, transparent 50%)",
              "radial-gradient(circle at 80% 80%, var(--primary-low-opacity) 0%, transparent 50%)",
              "radial-gradient(circle at 20% 20%, var(--primary-low-opacity) 0%, transparent 50%)",
            ]
          }}
          transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
          className="absolute inset-0 opacity-10"
          style={{ "--primary-low-opacity": "rgba(10, 54, 34, 0.2)" } as any}
        />
      </div>

      <div className="container mx-auto px-6 relative z-10 text-center">
        <div className="max-w-4xl mx-auto space-y-16">
          <div className="space-y-6">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/10 rounded-full text-primary"
            >
              <Mail size={16} />
              <span className="text-[10px] font-black uppercase tracking-[0.4em]">Internal Journals</span>
            </motion.div>
            <SplitText 
              text="Curated Purity." 
              className="font-heading text-6xl md:text-[100px] font-bold text-foreground leading-[0.8] tracking-tighter" 
            />
            <p className="text-xl md:text-2xl text-muted-foreground font-medium max-w-2xl mx-auto">
              Weekly insights into dairy science, farm life, and exclusive recipes. 
              No spam, just essence.
            </p>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-6">
             <div className="relative w-full max-w-md group">
                <input 
                  type="email" 
                  placeholder="Enter your email" 
                  className="w-full h-24 px-12 bg-white rounded-[32px] border border-border focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-xl font-medium transition-all"
                />
             </div>
             <Magnetic>
               <Button size="lg" className="h-24 px-14 rounded-[32px] bg-primary text-white font-bold text-2xl shadow-2xl hover:bg-primary/90 transition-all group">
                 Join List
                 <Send className="ml-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
               </Button>
             </Magnetic>
          </div>

          <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">
            Trusted by 10,000+ elite members.
          </p>
        </div>
      </div>
    </section>
  );
}

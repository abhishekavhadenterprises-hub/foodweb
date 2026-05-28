"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export function JoinCTA() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1 }}
          className="relative max-w-6xl mx-auto bg-primary rounded-[60px] p-12 md:p-24 text-center overflow-hidden shadow-2xl"
        >
          {/* Animated Background Orbs */}
          <motion.div 
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 90, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 10, repeat: Infinity }}
            className="absolute -top-32 -left-32 w-96 h-96 bg-secondary/20 rounded-full blur-[100px]"
          />
          <motion.div 
            animate={{ 
              scale: [1.2, 1, 1.2],
              rotate: [0, -90, 0],
              opacity: [0.3, 0.5, 0.3]
            }}
            transition={{ duration: 12, repeat: Infinity }}
            className="absolute -bottom-32 -right-32 w-96 h-96 bg-white/10 rounded-full blur-[100px]"
          />

          <div className="relative z-10 space-y-12">
            <div className="space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-6 py-2 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-white"
              >
                <Sparkles size={16} className="text-secondary" />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Become a Member</span>
              </motion.div>
              
              <motion.h2 
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 }}
                className="font-heading text-5xl md:text-8xl font-bold text-white tracking-tighter leading-[0.9]"
              >
                Ready to Experience <br />
                <span className="text-secondary italic font-medium">True Purity?</span>
              </motion.h2>
              
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 }}
                className="text-xl md:text-2xl text-white/70 max-w-2xl mx-auto font-medium"
              >
                Join 5,000+ families who have already made the switch to a healthier, 
                more transparent dairy lifestyle.
              </motion.p>
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Button size="lg" className="h-20 px-16 rounded-2xl bg-white text-primary hover:bg-white/90 font-bold text-xl shadow-2xl transition-all group">
                Join the Club
                <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
              <Button size="lg" variant="outline" className="h-20 px-16 rounded-2xl border-white/20 text-white hover:bg-white/10 font-bold text-xl backdrop-blur-sm transition-all">
                Contact Sales
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

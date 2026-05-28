"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { ArrowRight, ShoppingBag } from "lucide-react";
import Magnetic from "@/components/ui/motion/Magnetic";

export function ShopProductsCTA() {
  return (
    <section className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative max-w-6xl mx-auto bg-secondary rounded-[60px] p-12 md:p-24 text-center overflow-hidden shadow-2xl"
        >
          {/* Decorative Luminous Orbs */}
          <div className="absolute top-0 left-0 w-64 h-64 bg-white/20 rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
          
          <div className="relative z-10 space-y-10">
            <h2 className="font-heading text-5xl md:text-8xl font-bold text-primary tracking-tighter leading-[0.9]">
              Taste the <br />
              <span className="italic font-medium">Difference.</span>
            </h2>
            <p className="text-xl md:text-2xl text-primary/70 max-w-2xl mx-auto font-medium">
              Now that you know the science, it's time to experience the results. 
              Pure, fresh, and delivered today.
            </p>
            <div className="flex justify-center">
              <Magnetic>
                <Button size="lg" className="h-24 px-16 rounded-3xl bg-primary text-white hover:bg-primary/90 font-bold text-2xl shadow-2xl transition-all group">
                  <ShoppingBag className="mr-3 w-7 h-7" />
                  Shop All Products
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
                </Button>
              </Magnetic>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

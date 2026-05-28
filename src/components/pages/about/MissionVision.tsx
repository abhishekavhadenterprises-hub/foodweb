"use client";

import { motion } from "motion/react";
import { Quote } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

export function MissionVision() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: "easeOut" as const } },
  };

  return (
    <section className="py-32 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start"
        >
          {/* Mission Content */}
          <motion.div variants={itemVariants} className="space-y-12">
            <div className="relative">
              <Quote className="absolute -top-12 -left-12 text-primary/5 w-32 h-32" />
              <div className="space-y-6">
                <p className="text-primary font-bold tracking-[0.3em] uppercase text-[10px]">The Mission</p>
                <SplitText 
                  text="Restoring Trust In Every Drop." 
                  className="font-heading text-5xl md:text-7xl font-bold text-foreground leading-[1.1] tracking-tighter" 
                />
              </div>
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="text-xl text-muted-foreground leading-relaxed font-medium max-w-xl"
            >
              We started with a simple belief: everyone deserves access to milk that hasn't been 
              compromised. Our mission is to build a transparent bridge between the farm and your 
              home, ensuring that the integrity of nature is never lost in transit.
            </motion.p>
            <div className="pt-8 border-t border-border grid grid-cols-2 gap-12">
              <div>
                <p className="text-4xl font-bold text-primary">5,000+</p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-2">Families Served</p>
              </div>
              <div>
                <p className="text-4xl font-bold text-primary">100%</p>
                <p className="text-xs font-bold text-muted-foreground uppercase tracking-widest mt-2">Purity Guaranteed</p>
              </div>
            </div>
          </motion.div>

          {/* Vision Content */}
          <motion.div variants={itemVariants} className="lg:mt-32 space-y-12 bg-muted/30 p-12 md:p-20 rounded-[60px] border border-border relative overflow-hidden group">
            {/* Animated Background Mesh */}
            <motion.div 
              animate={{ 
                scale: [1, 1.2, 1],
                opacity: [0.1, 0.2, 0.1]
              }}
              transition={{ duration: 5, repeat: Infinity }}
              className="absolute top-0 right-0 w-64 h-64 bg-primary rounded-full blur-[100px]" 
            />
            
            <div className="space-y-6 relative z-10">
              <p className="text-primary font-bold tracking-[0.3em] uppercase text-[10px]">The Vision</p>
              <SplitText 
                text="To become the gold standard of dairy purity in India." 
                className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight tracking-tight" 
              />
              <motion.p 
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 1 }}
                className="text-lg text-muted-foreground leading-relaxed font-medium italic"
              >
                "We envision a future where 'pure' isn't just a marketing term, but a baseline 
                standard for every household. A future where children grow up on milk that 
                is as honest as the farmers who produce it."
              </motion.p>
              <div className="flex items-center gap-6 pt-6">
                <div className="w-16 h-[1px] bg-primary" />
                <span className="text-xs font-black uppercase tracking-widest text-foreground/40">Our Commitment</span>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}

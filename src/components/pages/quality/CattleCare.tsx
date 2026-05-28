"use client";

import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { useRef } from "react";
import { SplitText } from "@/components/ui/motion/SplitText";
import { Sparkles, Heart, Activity } from "lucide-react";

export function CattleCare() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const img1Y = useTransform(scrollYProgress, [0, 1], [-100, 100]);
  const img2Y = useTransform(scrollYProgress, [0, 1], [100, -100]);
  const img3Y = useTransform(scrollYProgress, [0, 1], [-50, 150]);

  return (
    <section ref={containerRef} className="py-48 bg-background overflow-hidden relative">
      {/* Background Decorative Text */}
      <div className="absolute top-1/4 left-0 w-full text-center opacity-[0.02] pointer-events-none">
        <p className="text-[25vw] font-black leading-none">ETHICS</p>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          
          {/* Column 1: The "Elite Collage" */}
          <div className="lg:col-span-6 relative h-[600px] md:h-[800px]">
            {/* Image 1: Main Focus */}
            <motion.div 
              style={{ y: img1Y }}
              className="absolute top-0 left-0 w-2/3 aspect-[4/5] rounded-[60px] overflow-hidden shadow-2xl z-20 border-8 border-background"
            >
              <Image 
                src="/farm_family_legacy_1778479708102.png" 
                alt="Ethical Farming" 
                fill 
                className="object-cover"
              />
              <div className="absolute inset-0 bg-linear-to-t from-black/40 to-transparent" />
            </motion.div>

            {/* Image 2: Support Focus */}
            <motion.div 
              style={{ y: img2Y }}
              className="absolute top-1/4 right-0 w-1/2 aspect-square rounded-[60px] overflow-hidden shadow-2xl z-10 border-8 border-background"
            >
              <Image 
                src="/media__1778576926704.png" 
                alt="Organic Fodder" 
                fill 
                className="object-cover"
              />
            </motion.div>

            {/* Image 3: Detail Focus */}
            <motion.div 
              style={{ y: img3Y }}
              className="absolute -bottom-20 left-1/4 w-1/3 aspect-[3/4] rounded-[40px] overflow-hidden shadow-2xl z-30 border-8 border-background bg-secondary/10 flex items-center justify-center"
            >
              <div className="p-8 text-center space-y-2">
                 <Heart className="text-primary w-10 h-10 mx-auto animate-pulse" />
                 <p className="text-[10px] font-black uppercase tracking-widest text-primary">Certified Well-being</p>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Content */}
          <div className="lg:col-span-6 space-y-16">
            <div className="space-y-8">
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/5 rounded-full"
                >
                  <Sparkles className="text-primary w-4 h-4" />
                  <span className="text-primary text-[10px] font-black uppercase tracking-[0.4em]">Life-First Philosophy</span>
                </motion.div>
                <SplitText 
                  text="The Soul of Sourcing." 
                  className="font-heading text-6xl md:text-[90px] font-bold text-foreground leading-[0.85] tracking-tighter" 
                />
              </div>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-2xl text-muted-foreground leading-relaxed font-medium"
              >
                We believe that the quality of milk is a direct reflection of the 
                life a cow leads. Our farms are sanctuaries, not factories.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {[
                { icon: Leaf, title: "Zero-Chemical Diet", desc: "100% organic, pesticide-free fodder grown on our own land." },
                { icon: Activity, title: "Biometric Audits", desc: "Wearable tech monitors health, stress, and activity 24/7." }
              ].map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.7 + (i * 0.1) }}
                  className="space-y-6 group"
                >
                  <div className="w-14 h-14 rounded-2xl bg-muted flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                    <item.icon size={28} />
                  </div>
                  <div className="space-y-2">
                    <h4 className="text-2xl font-bold text-foreground tracking-tight">{item.title}</h4>
                    <p className="text-muted-foreground leading-relaxed font-medium">{item.desc}</p>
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

// Helper for local use if Leaf is not imported globally
function Leaf(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
      <path d="M2 21c0-3 1.85-5.36 5.08-6C10.7 14.4 12 14 15 12c-2 3-1 4-5 6-3 1.5-5.34 3-8 3Z" />
    </svg>
  )
}

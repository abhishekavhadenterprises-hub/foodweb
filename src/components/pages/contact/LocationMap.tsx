"use client";

import { motion, useScroll, useTransform } from "motion/react";
import { useRef } from "react";
import { MapPin, Navigation, Map as MapIcon, Share2 } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

export function LocationMap() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const mapScale = useTransform(scrollYProgress, [0, 0.5, 1], [1, 1.1, 1]);
  const mapY = useTransform(scrollYProgress, [0, 1], [-50, 50]);

  return (
    <section ref={containerRef} className="py-48 bg-muted/30 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-24 mb-32">
          <div className="max-w-2xl space-y-8">
            <div className="space-y-4">
               <motion.div
                 initial={{ opacity: 0, scale: 0.8 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/5 rounded-full text-primary"
               >
                 <MapPin size={16} />
                 <span className="text-[10px] font-black uppercase tracking-[0.5em]">Physical Presence</span>
               </motion.div>
               <SplitText 
                 text="Visit The Estate." 
                 className="font-heading text-6xl md:text-[90px] font-bold text-foreground leading-[0.8] tracking-tighter" 
               />
            </div>
            <p className="text-2xl text-muted-foreground leading-relaxed font-medium">
               Located in the heart of Heritage Estates, our headquarters is where 
               the vision of pure-dairy comes to life.
            </p>
          </div>
          
          <div className="flex gap-6">
             <Magnetic>
               <div className="w-20 h-20 rounded-full bg-white border border-border flex items-center justify-center text-primary shadow-xl cursor-pointer hover:bg-primary hover:text-white transition-all duration-500">
                  <Navigation size={28} />
               </div>
             </Magnetic>
             <Magnetic>
               <div className="w-20 h-20 rounded-full bg-white border border-border flex items-center justify-center text-primary shadow-xl cursor-pointer hover:bg-primary hover:text-white transition-all duration-500">
                  <Share2 size={28} />
               </div>
             </Magnetic>
          </div>
        </div>

        <div className="relative h-[600px] w-full rounded-[80px] overflow-hidden border border-border shadow-2xl">
          <motion.div 
            style={{ scale: mapScale, y: mapY }}
            className="absolute inset-0 bg-[url('/media__1778576926704.png')] bg-cover bg-center"
          >
             {/* Map Overlay Filter */}
             <div className="absolute inset-0 bg-primary/20 backdrop-grayscale mix-blend-multiply" />
             
             {/* Technical Map Marker */}
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2">
                <motion.div 
                  animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                  transition={{ duration: 3, repeat: Infinity }}
                  className="w-48 h-48 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center backdrop-blur-sm"
                >
                   <div className="w-12 h-12 bg-primary text-white rounded-full flex items-center justify-center shadow-[0_0_50px_rgba(10,54,34,0.5)]">
                      <MapIcon size={24} />
                   </div>
                </motion.div>
             </div>
          </motion.div>

          {/* Floating UI Card */}
          <motion.div 
            initial={{ x: 50, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            className="absolute bottom-12 right-12 p-10 bg-white/90 backdrop-blur-3xl border border-white/20 rounded-[40px] shadow-2xl max-w-sm space-y-6"
          >
             <div className="space-y-1">
                <p className="text-[10px] font-black uppercase tracking-widest text-primary">Heritage Headquarters</p>
                <h4 className="text-2xl font-bold">Suite 405, Estate Tower</h4>
             </div>
             <p className="text-muted-foreground font-medium">
                Our doors are open for curated tours and strategic discussions.
             </p>
             <div className="pt-6 border-t border-border flex items-center justify-between">
                <span className="text-[10px] font-black text-foreground uppercase tracking-widest">Status: Open</span>
                <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
             </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

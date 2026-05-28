"use client";

import { motion, useScroll, useTransform, useVelocity, useSpring } from "motion/react";
import { useRef } from "react";
import Image from "next/image";
import { Play, ArrowRight } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

const YoutubeIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
  >
    <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.46-5.58z" />
    <polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02" />
  </svg>
);

const vlogs = [
  { id: 1, title: "A Day in the Life: Farmer Aman", thumbnail: "/farm_family_legacy_1778479708102.png", duration: "12:45" },
  { id: 2, title: "Sustainable Irrigation Tech", thumbnail: "/media__1778576926704.png", duration: "08:20" },
  { id: 3, title: "The Art of Organic Fodder", thumbnail: "/media__1778576926704.png", duration: "15:10" },
  { id: 4, title: "Winter Care Protocols", thumbnail: "/media__1778479473339.png", duration: "10:30" },
];

export function FarmVlogs() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scrollVelocity = useVelocity(scrollYProgress);
  const skewXRaw = useTransform(scrollVelocity, [-0.5, 0.5], [-20, 20]);
  const skewX = useSpring(skewXRaw, { stiffness: 100, damping: 30 });

  // Use a smoother transform range
  const x = useTransform(scrollYProgress, [0.1, 0.9], ["20%", "-60%"]);

  return (
    <section ref={containerRef} className="relative h-[300vh] bg-primary overflow-clip">
      <div className="sticky top-0 h-screen flex flex-col justify-center overflow-hidden">
        
        {/* Section Header */}
        <div className="container mx-auto px-6 mb-24 relative z-20">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-12">
            <div className="space-y-6 max-w-2xl">
              <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                className="inline-flex items-center gap-3 px-4 py-1.5 bg-white/10 rounded-full text-secondary"
              >
                <YoutubeIcon size={16} />
                <span className="text-[10px] font-black uppercase tracking-[0.4em]">Visual Diaries</span>
              </motion.div>
              <SplitText 
                text="The Human Element." 
                className="font-heading text-6xl md:text-[100px] font-bold text-white leading-[0.8] tracking-tighter" 
              />
            </div>
            <motion.p 
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              className="text-white/60 text-xl font-medium max-w-sm"
            >
              Go behind the scenes and witness the dedication that goes into every single bottle.
            </motion.p>
          </div>
        </div>

        {/* Horizontal Track */}
        <motion.div style={{ x, skewX }} className="flex gap-12 px-6 relative z-10">
          {vlogs.map((vlog) => (
            <div key={vlog.id} className="relative shrink-0 w-[85vw] md:w-[600px] aspect-video group">
              <div className="absolute inset-0 bg-white/5 rounded-[60px] border border-white/10 overflow-hidden shadow-2xl">
                <Image 
                  src={vlog.thumbnail} 
                  alt={vlog.title} 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-1000" 
                />
                <div className="absolute inset-0 bg-black/40 group-hover:bg-black/20 transition-colors duration-500" />
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center">
                   <motion.div 
                     whileHover={{ scale: 1.1 }}
                     className="w-24 h-24 rounded-full bg-white text-primary flex items-center justify-center shadow-2xl transition-transform"
                   >
                      <Play fill="currentColor" size={32} className="ml-1" />
                   </motion.div>
                </div>

                {/* Vlog Info */}
                <div className="absolute bottom-12 left-12 right-12 flex items-end justify-between text-white">
                   <div className="space-y-2 max-w-xs">
                      <p className="text-[10px] font-black uppercase tracking-widest text-secondary">{vlog.duration}</p>
                      <h4 className="text-2xl font-bold leading-tight">{vlog.title}</h4>
                   </div>
                   <ArrowRight className="w-8 h-8 opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all duration-500" />
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Background Decorative Text */}
        <div className="absolute bottom-0 left-0 w-full pointer-events-none opacity-[0.03] translate-y-1/2">
           <h2 className="text-[30vw] font-black text-white leading-none whitespace-nowrap">DOCUMENTARY</h2>
        </div>
      </div>
    </section>
  );
}

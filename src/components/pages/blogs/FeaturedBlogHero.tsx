"use client";

import { motion, useScroll, useTransform, useSpring, useMotionValue } from "motion/react";
import { useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Clock, User, Calendar, Sparkles } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";
import { Button } from "@/components/ui/button";

export function FeaturedBlogHero({ post }: { post: any }) {
  const containerRef = useRef<HTMLDivElement>(null);
  
  // Mouse interaction
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { damping: 50, stiffness: 200 });
  const springY = useSpring(mouseY, { damping: 50, stiffness: 200 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      mouseX.set((clientX / innerWidth - 0.5) * 30);
      mouseY.set((clientY / innerHeight - 0.5) * 30);
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, [mouseX, mouseY]);

  // Scroll parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const imgScale = useTransform(scrollYProgress, [0, 1], [1.1, 1.3]);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, 150]);
  const bgOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.4]);

  return (
    <section 
      ref={containerRef} 
      className="relative h-screen min-h-[900px] flex items-center overflow-hidden bg-background"
    >
      {/* Background Image with Parallax & Mouse Effect */}
      <div className="absolute inset-0 z-0">
        <motion.div 
          style={{ 
            scale: imgScale, 
            x: useTransform(springX, (v) => v * -0.5),
            y: useTransform(springY, (v) => v * -0.5),
            opacity: bgOpacity
          }} 
          className="relative w-full h-full"
        >
          <Image 
            src={post.image} 
            alt={post.title} 
            fill 
            className="object-cover brightness-[0.4]"
            priority
          />
          <div className="absolute inset-0 bg-linear-to-b from-background/80 via-transparent to-background" />
        </motion.div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          style={{ 
            y: contentY,
            x: springX,
          }} 
          className="max-w-5xl space-y-16"
        >
          
          <div className="space-y-10 relative">
            {/* Signature Floating Badge - Enhanced */}
            <motion.div 
              animate={{ 
                rotate: [0, 360],
              }}
              transition={{ 
                duration: 25, 
                repeat: Infinity, 
                ease: "linear" 
              }}
              className="absolute -top-32 -left-32 w-48 h-48 hidden lg:flex items-center justify-center pointer-events-none"
            >
               <svg viewBox="0 0 100 100" className="w-full h-full opacity-40">
                 <path id="circlePathHero" d="M 50, 50 m -40, 0 a 40,40 0 1,1 80,0 a 40,40 0 1,1 -80,0" fill="none" />
                 <text className="text-[8px] font-black uppercase tracking-[0.3em] fill-white">
                   <textPath xlinkHref="#circlePathHero">
                     ELITE HERITAGE • PURE NARRATIVE • ORGANIC LIFE • 
                   </textPath>
                 </text>
               </svg>
               <div className="absolute inset-0 flex items-center justify-center">
                  <motion.div 
                    animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
                    transition={{ duration: 3, repeat: Infinity }}
                    className="w-3 h-3 rounded-full bg-secondary shadow-[0_0_30px_rgba(240,187,80,1)]" 
                  />
               </div>
            </motion.div>

            <div className="space-y-6">
              <motion.div 
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                className="inline-flex items-center gap-4 px-6 py-2 bg-white/5 backdrop-blur-3xl border border-white/10 rounded-full text-secondary"
              >
                <Sparkles size={16} className="animate-pulse" />
                <span className="text-[10px] font-black uppercase tracking-[0.5em]">Exclusive Journal</span>
              </motion.div>

              <div className="space-y-4">
                <SplitText 
                  text={post.title} 
                  className="font-heading text-6xl md:text-[110px] font-bold text-white leading-[0.8] tracking-tighter" 
                />
              </div>

              <motion.div 
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="flex flex-wrap items-center gap-10 text-white/50 text-sm font-bold"
              >
                <div className="flex items-center gap-3">
                  <Calendar size={18} className="text-secondary" />
                  {post.date}
                </div>
                <div className="flex items-center gap-3">
                  <User size={18} className="text-secondary" />
                  {post.author}
                </div>
                <div className="flex items-center gap-3">
                  <Clock size={18} className="text-secondary" />
                  {post.readTime} Reading Time
                </div>
              </motion.div>
            </div>
          </div>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1 }}
            className="text-2xl md:text-3xl text-white/70 leading-relaxed max-w-3xl font-medium tracking-tight"
          >
            {post.excerpt}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.2 }}
            className="flex flex-col sm:flex-row gap-8"
          >
            <Magnetic>
              <Button asChild size="lg" className="h-24 px-16 rounded-[2rem] bg-white text-primary hover:bg-secondary hover:text-primary font-black text-2xl shadow-[0_32px_64px_-16px_rgba(0,0,0,0.5)] transition-all group">
                <Link href={`/blogs/${post.id}`} className="flex items-center gap-4">
                  Read Full Journal <ArrowRight className="w-8 h-8 group-hover:translate-x-2 transition-transform" />
                </Link>
              </Button>
            </Magnetic>
            
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.5 }}
              className="flex items-center gap-4 px-8 border-l border-white/10"
            >
               <div className="w-12 h-12 rounded-full bg-secondary/10 flex items-center justify-center text-secondary border border-secondary/20">
                  <Clock size={20} />
               </div>
               <div>
                  <p className="text-white font-bold">Trending Story</p>
                  <p className="text-white/40 text-[10px] uppercase font-black tracking-widest">1.2k Reads Today</p>
               </div>
            </motion.div>
          </motion.div>

        </motion.div>
      </div>

      {/* Decorative Bottom Accents */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-linear-to-t from-background to-transparent" />
      <div className="absolute bottom-12 left-12 hidden lg:flex flex-col items-center gap-10 opacity-20">
        <motion.div
          animate={{ y: [0, 20, 0] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="w-[1px] h-32 bg-linear-to-b from-white to-transparent"
        />
        <span className="text-[10px] font-black tracking-[0.6em] uppercase text-white vertical-text">Purity</span>
      </div>
    </section>
  );
}

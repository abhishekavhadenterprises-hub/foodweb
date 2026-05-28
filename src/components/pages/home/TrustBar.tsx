"use client";

import { ShieldCheck, Truck, UsersRound, Leaf, BadgeCheck, Sparkles } from "lucide-react";
import { motion } from "motion/react";

const trustItems = [
  { icon: ShieldCheck, text: "100% Antibiotic-Free Milk" },
  { icon: BadgeCheck, text: "Aflatoxin-Safe Quality" },
  { icon: Truck, text: "Delivered Fresh Every Day" },
  { icon: UsersRound, text: "Trusted by 5,000+ Families" },
  { icon: Leaf, text: "Sourced from 500+ Farmers" },
  { icon: Sparkles, text: "Lab-Tested Every Batch" },
];

export function TrustBar() {
  return (
    <section className="bg-primary py-8 overflow-hidden relative group">
      {/* 1. Subtle Animated Background Glow */}
      <div className="absolute inset-0 bg-linear-to-r from-transparent via-white/[0.05] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-[2000ms] ease-in-out" />

      {/* 2. Gradient Edge Masks for Cinematic Fade */}
      <div className="absolute inset-y-0 left-0 w-32 bg-linear-to-r from-primary to-transparent z-10" />
      <div className="absolute inset-y-0 right-0 w-32 bg-linear-to-l from-primary to-transparent z-10" />

      <div className="relative flex whitespace-nowrap">
        {/* 3. Infinite Marquee Loop (Repeated twice for seamlessness) */}
        <motion.div
          animate={{ x: ["0%", "-50%"] }}
          transition={{
            duration: 30,
            repeat: Infinity,
            ease: "linear"
          }}
          className="flex items-center gap-16 md:gap-24 px-12"
        >
          {[...trustItems, ...trustItems].map((item, index) => (
            <div
              key={index}
              className="flex items-center gap-4 group/item cursor-default"
            >
              <div className="relative">
                {/* Icon Glow */}
                <div className="absolute inset-0 bg-secondary/20 blur-md rounded-full opacity-0 group-hover/item:opacity-100 transition-opacity" />
                <item.icon size={20} className="relative text-secondary group-hover/item:scale-125 transition-transform duration-500" />
              </div>

              <div className="flex flex-col">
                <span className="text-[10px] font-bold text-white/30 uppercase tracking-[0.4em] leading-none mb-1">
                  Verified Standard
                </span>
                <span className="text-sm font-bold text-white/90 tracking-tight uppercase group-hover/item:text-secondary transition-colors duration-300">
                  {item.text}
                </span>
              </div>

              {/* Separator Accent */}
              <div className="ml-8 md:ml-12 w-[1px] h-4 bg-white/10" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* 4. Interactive Bottom Accent */}
      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-linear-to-r from-transparent via-white/10 to-transparent" />
    </section>
  );
}

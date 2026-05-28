"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Star } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const categories = [
  { 
    name: "Fresh Milk", 
    count: "12 Items", 
    image: "/category_milk_png_1778576972722.png", 
    color: "from-blue-500/20 to-transparent",
    tag: "A2 Certified"
  },
  { 
    name: "Pure Ghee", 
    count: "4 Items", 
    image: "/category_ghee_png_1778576988060.png", 
    color: "from-amber-500/20 to-transparent",
    tag: "Bilona Method"
  },
  { 
    name: "Fresh Paneer", 
    count: "3 Items", 
    image: "/category_paneer_png_1778577004912.png", 
    color: "from-emerald-500/20 to-transparent",
    tag: "Hand-Made"
  },
  { 
    name: "Creamy Curd", 
    count: "5 Items", 
    image: "/category_curd_png_1778577019212.png", 
    color: "from-green-500/20 to-transparent",
    tag: "Probiotic"
  },
  { 
    name: "Buttermilk", 
    count: "6 Items", 
    image: "/category_buttermilk_png_1778577037789.png", 
    color: "from-sky-500/20 to-transparent",
    tag: "Naturally Spiced"
  },
  { 
    name: "Shrikhand", 
    count: "8 Items", 
    image: "/category_shrikhand_png_1778577055923.png", 
    color: "from-pink-500/20 to-transparent",
    tag: "Low Sugar"
  },
];

export function CategoryGrid() {
  return (
    <section className="relative py-32 bg-mesh overflow-hidden">
      {/* Background Accent Typography (Center Aligned & Refined) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-foreground/[0.07] font-heading text-[30vw] select-none pointer-events-none uppercase font-bold tracking-tighter whitespace-nowrap">
        Bazaar
      </div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-20">
          <div className="space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3"
            >
              <div className="h-[2px] w-8 bg-primary" />
              <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs">Direct from Farm</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="font-heading text-6xl md:text-8xl font-bold text-foreground leading-[0.85] tracking-tight"
            >
              Discover Our <br />
              <span className="text-primary italic font-medium">Daily Bazaar.</span>
            </motion.h2>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <Link
              href="/products"
              className="group flex items-center gap-6 bg-white/40 backdrop-blur-xl px-10 py-6 rounded-2xl border border-white/60 hover:border-primary/20 hover:shadow-2xl transition-all"
            >
              <span className="text-foreground font-bold uppercase tracking-widest text-[10px]">Explore Full Catalog</span>
              <div className="w-12 h-12 rounded-full bg-primary text-white flex items-center justify-center group-hover:scale-110 transition-all">
                <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>
          </motion.div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
          {categories.map((cat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: i * 0.1 }}
              whileHover={{ y: -10 }}
              className="group relative h-[450px] rounded-[3rem] overflow-hidden bg-zinc-900 border border-white/10 shadow-sm hover:shadow-[0_40px_80px_-20px_rgba(0,0,0,0.3)] transition-all duration-700 cursor-pointer"
            >
              {/* Product Image Layer */}
              <div className="absolute inset-0 z-0">
                <Image 
                  src={cat.image} 
                  alt={cat.name} 
                  fill 
                  unoptimized
                  className="object-cover group-hover:scale-110 transition-transform duration-1000 opacity-80 group-hover:opacity-100"
                />
                {/* Dark Overlay for Text Legibility */}
                <div className="absolute inset-0 bg-linear-to-t from-black/80 via-black/20 to-transparent z-10" />
              </div>

              {/* Tag Badge */}
              <div className="absolute top-8 left-8 z-20">
                <span className="bg-white/10 backdrop-blur-md text-white text-[9px] font-bold px-4 py-2 rounded-full uppercase tracking-widest border border-white/20">
                  {cat.tag}
                </span>
              </div>

              <div className="relative h-full p-10 flex flex-col justify-end z-20">
                <div className="space-y-4">
                  <div className="flex items-center gap-2 text-amber-400">
                    <Star size={14} fill="currentColor" />
                    <span className="text-[10px] font-bold tracking-widest uppercase">Premium Grade</span>
                  </div>

                  <div className="space-y-1">
                    <h4 className="font-heading text-4xl font-bold text-white leading-none">
                      {cat.name}
                    </h4>
                    <p className="text-[10px] text-white/50 font-bold uppercase tracking-[0.3em]">{cat.count}</p>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                     <div className="flex -space-x-3">
                        {[1, 2, 3].map((j) => (
                          <div key={j} className="w-10 h-10 rounded-full border-2 border-zinc-800 bg-zinc-700" />
                        ))}
                     </div>
                     
                     <div className="w-14 h-14 rounded-2xl bg-primary text-white flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500 shadow-xl shadow-primary/20">
                        <ArrowRight size={24} />
                     </div>
                  </div>
                </div>
              </div>

              {/* Shimmer Overlay */}
              <div className="absolute inset-0 pointer-events-none bg-linear-to-tr from-white/0 via-white/5 to-white/0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ShoppingCart, Star, ArrowRight, Heart, ShieldCheck } from "lucide-react";
import { motion, useScroll, useTransform, useSpring } from "motion/react";
import { useRef } from "react";
import { cn } from "@/lib/utils";

const products = [
  {
    id: 1,
    name: "Pure A2 Cow Milk",
    price: "₹68",
    unit: "per liter",
    image: "/featured_milk_bottle_png_1778577696019.png",
    tag: "Most Popular",
    rating: 4.9,
    color: "from-emerald-500/30 to-transparent",
    desc: "Directly from our heritage farms, chilled within 20 minutes to preserve nutrients."
  },
  {
    id: 2,
    name: "Hand-Churned Ghee",
    price: "₹850",
    unit: "per 500ml",
    image: "/featured_ghee_jar_png_1778577711702.png",
    tag: "Traditional",
    rating: 5.0,
    color: "from-amber-500/30 to-transparent",
    desc: "Made from A2 curd using the ancient Bilona method. Slow-cooked over firewood."
  },
  {
    id: 3,
    name: "Artisanal Paneer",
    price: "₹120",
    unit: "per 200g",
    image: "/featured_paneer_block_png_1778577728058.png",
    tag: "Farm Fresh",
    rating: 4.8,
    color: "from-blue-500/30 to-transparent",
    desc: "Soft, malai paneer made with 100% pure milk and no preservatives."
  },
  {
    id: 4,
    name: "Probiotic Thick Curd",
    price: "₹55",
    unit: "per 400g",
    image: "/featured_curd_pot_png_1778577744186.png",
    tag: "Immunity+",
    rating: 4.9,
    color: "from-rose-500/30 to-transparent",
    desc: "Naturally set in traditional clay pots. Thick, creamy, and packed with live cultures."
  }
];

function ProductCard({ product, index }: { product: any; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      className="group relative flex-none w-[85vw] md:w-[40vw] lg:w-[30vw] h-[55vh] min-h-[450px] rounded-[3rem] overflow-hidden bg-zinc-900 border border-white/10 shadow-2xl"
    >
      <div className="absolute inset-0 z-0">
        <Image
          src={product.image}
          alt={product.name}
          fill
          unoptimized
          className="object-cover group-hover:scale-105 transition-transform duration-1000 opacity-90 group-hover:opacity-100"
        />
        <div className={cn("absolute inset-0 bg-linear-to-b from-black/10 via-transparent to-black/90", product.color)} />
      </div>

      <div className="relative h-full p-10 flex flex-col justify-between z-10">
        <div className="flex justify-between items-start">
          <div className="space-y-3">
            <span className="inline-block px-4 py-1 bg-white/10 backdrop-blur-md border border-white/20 rounded-full text-[9px] font-bold text-white uppercase tracking-widest">
              {product.tag}
            </span>
            <div className="flex items-center gap-1 text-amber-400">
              <Star size={12} fill="currentColor" />
              <span className="text-[10px] font-bold tracking-widest">{product.rating} (500+)</span>
            </div>
          </div>
          <button className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-md border border-white/10 flex items-center justify-center text-white hover:bg-primary hover:text-white transition-all group/heart">
            <Heart size={20} className="group-hover/heart:fill-current" />
          </button>
        </div>

        <div className="space-y-6">
          <div className="space-y-2">
            <h4 className="font-heading text-3xl md:text-4xl font-bold text-white leading-tight tracking-tight">
              {product.name}
            </h4>
            <p className="text-white/40 text-xs md:text-sm leading-relaxed max-w-sm line-clamp-2">
              {product.desc}
            </p>
          </div>

          <div className="flex items-center justify-between pt-6 border-t border-white/5">
            <div className="space-y-0.5">
              <p className="text-[9px] font-bold text-white/30 uppercase tracking-[0.3em]">Pure Value</p>
              <div className="flex items-baseline gap-2">
                <span className="text-2xl font-bold text-white">{product.price}</span>
                <span className="text-white/40 text-[10px] font-bold">{product.unit}</span>
              </div>
            </div>
            <Button className="h-14 px-8 rounded-xl bg-white text-zinc-900 font-bold hover:bg-primary hover:text-white transition-all group/btn shadow-xl text-sm">
              Add to Basket
              <ShoppingCart className="ml-2 w-4 h-4 group-hover/btn:scale-110 transition-transform" />
            </Button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export function FeaturedProducts() {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-60%"]);
  const springX = useSpring(x, { stiffness: 100, damping: 50, mass: 1 });

  return (
    <section ref={containerRef} className="relative h-[400vh] bg-background">
      <div className="sticky top-0 h-screen w-full flex flex-col justify-center overflow-hidden py-12">
        
        {/* Header Content - Compact */}
        <div className="container relative z-20 mx-auto px-6 mb-12 pt-32">
          <div className="flex flex-col md:flex-row justify-between items-end gap-12">
            <div className="space-y-4">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="flex items-center gap-4"
              >
                <div className="h-[1px] w-12 bg-primary" />
                <span className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]">Pure Selections</span>
              </motion.div>
              
              <h2 className="font-heading text-6xl md:text-8xl font-bold text-foreground leading-[0.85] tracking-tighter">
                The Signature <br />
                <span className="text-primary italic font-medium">Collection.</span>
              </h2>
            </div>

            <div className="hidden lg:flex items-center gap-8">
               <div className="p-6 rounded-3xl bg-muted/50 border border-border space-y-2 max-w-[240px]">
                  <div className="flex items-center gap-2 text-primary">
                    <ShieldCheck size={18} />
                    <span className="text-[10px] font-bold uppercase tracking-widest">Zero Adulteration</span>
                  </div>
                  <p className="text-[11px] font-medium text-muted-foreground leading-relaxed">
                    Tested for 24+ purity parameters in our elite labs.
                  </p>
               </div>
            </div>
          </div>
        </div>

        {/* Horizontal Sliding Showcase */}
        <div className="relative z-10 w-full">
          <motion.div 
            style={{ x: springX }}
            className="flex flex-nowrap gap-12 px-6 md:px-20 min-w-max"
          >
            {products.map((product, i) => (
              <ProductCard key={product.id} product={product} index={i} />
            ))}
            
            {/* View All Card */}
            <div className="flex-none w-[80vw] md:w-[35vw] lg:w-[25vw] h-[55vh] min-h-[450px] rounded-[3rem] border-2 border-dashed border-primary/20 flex flex-col items-center justify-center gap-8 hover:bg-primary/5 transition-all group">
               <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                  <ArrowRight size={32} />
               </div>
               <div className="text-center space-y-1">
                  <h4 className="font-heading text-2xl font-bold text-foreground">View Full Bazaar</h4>
                  <p className="text-muted-foreground text-[10px] font-bold uppercase tracking-widest">30+ Premium Products</p>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Scroll Progress Bar */}
        <div className="mt-16 mx-auto w-48 h-1 bg-primary/10 rounded-full overflow-hidden">
          <motion.div 
            style={{ scaleX: scrollYProgress }}
            className="h-full bg-primary origin-left"
          />
        </div>
      </div>
    </section>
  );
}

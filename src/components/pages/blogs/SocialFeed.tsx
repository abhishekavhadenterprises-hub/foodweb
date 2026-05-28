"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import Image from "next/image";
import { Heart, MessageCircle } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

const InstagramIcon = ({ size = 24, className = "" }: { size?: number, className?: string }) => (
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
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const feed = [
  { id: 1, img: "/farm_family_legacy_1778479708102.png", likes: "1.2k", comments: "48", aspect: "aspect-[4/5]" },
  { id: 2, img: "/media__1778576926704.png", likes: "850", comments: "22", aspect: "aspect-square" },
  { id: 3, img: "/media__1778576926704.png", likes: "2.4k", comments: "112", aspect: "aspect-[3/4]" },
  { id: 4, img: "/healthy_life_hero_farm_1778479473339.png", likes: "1.8k", comments: "64", aspect: "aspect-square" },
  { id: 5, img: "/farm_family_legacy_1778479708102.png", likes: "920", comments: "15", aspect: "aspect-[4/5]" },
  { id: 6, img: "/media__1778576926704.png", likes: "3.1k", comments: "156", aspect: "aspect-[3/4]" },
];

export function SocialFeed() {
  return (
    <section className="py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="text-center space-y-12 mb-32">
          <div className="space-y-4">
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="inline-flex items-center gap-3 px-5 py-2 bg-primary/5 rounded-full text-primary mx-auto"
            >
              <InstagramIcon size={18} />
              <span className="text-[10px] font-black uppercase tracking-[0.5em]">@HealthyLifeDairy</span>
            </motion.div>
            <SplitText 
              text="Living Pure." 
              className="font-heading text-6xl md:text-[120px] font-bold text-foreground leading-[0.8] tracking-tighter" 
            />
          </div>
          <p className="text-xl text-muted-foreground font-medium max-w-xl mx-auto">
            Join our community of 50k+ conscious consumers on Instagram.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
          {feed.map((post, i) => (
            <ParallaxCard key={post.id} post={post} index={i} />
          ))}
        </div>
      </div>

      {/* Decorative Orbs */}
      <div className="absolute -top-1/4 -right-1/4 w-[800px] h-[800px] bg-primary/5 blur-[120px] rounded-full" />
      <div className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-secondary/5 blur-[100px] rounded-full" />
    </section>
  );
}

function ParallaxCard({ post, index }: { post: any; index: number }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, (index % 3 + 1) * 30]);

  return (
    <motion.div
      ref={ref}
      style={{ y }}
      initial={{ opacity: 0, scale: 0.9, y: 50 }}
      whileInView={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: index * 0.1 }}
      viewport={{ once: true }}
      className={`relative group rounded-[40px] overflow-hidden shadow-2xl ${post.aspect}`}
    >
      <Image 
        src={post.img} 
        alt="Social feed" 
        fill
        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-1000" 
      />
      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-8 text-white font-bold text-xl">
         <div className="flex items-center gap-2">
            <Heart size={24} fill="white" />
            {post.likes}
         </div>
         <div className="flex items-center gap-2">
            <MessageCircle size={24} fill="white" />
            {post.comments}
         </div>
      </div>
    </motion.div>
  );
}

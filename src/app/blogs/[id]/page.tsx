"use client";

import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { 
  Calendar, 
  UserRound, 
  ArrowLeft, 
  Clock, 
  Globe, 
  Send, 
  Link2, 
  CheckCircle, 
  ShoppingBag,
  ArrowRight,
  MessageCircle,
  PlayCircle
} from "lucide-react";
import { blogPosts } from "@/data/blogs";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";
import { PerspectiveCard } from "@/components/ui/motion/PerspectiveCard";

export default function BlogDetailPage() {
  const params = useParams();
  const id = Number(params.id);
  const post = blogPosts.find((p) => p.id === id);
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  const { scrollYProgress: articleProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const imgScale = useTransform(articleProgress, [0, 1], [1, 1.2]);

  if (!post) {
    return (
      <div className="pt-32 text-center space-y-4">
        <h1 className="text-4xl font-bold">Story Not Found</h1>
        <Button asChild className="rounded-full">
          <Link href="/blogs">Back to Stories</Link>
        </Button>
      </div>
    );
  }

  const relatedPosts = blogPosts.filter(p => p.category === post.category && p.id !== post.id).slice(0, 3);

  return (
    <div className="min-h-screen bg-background pb-32">
      {/* 1. Reading Progress Bar */}
      <motion.div 
        className="fixed top-0 left-0 right-0 h-1.5 bg-primary z-[70] origin-left" 
        style={{ scaleX }}
      />

      {/* Floating Social Share (Desktop) */}
      <aside className="fixed left-12 top-1/2 -translate-y-1/2 hidden xl:flex flex-col gap-6 z-40">
         {[
           { icon: Globe, label: "Share on Facebook" },
           { icon: Send, label: "Share on Twitter" },
           { icon: MessageCircle, label: "Share on WhatsApp" },
           { icon: Link2, label: "Copy Link" },
         ].map((social, i) => (
           <Magnetic key={i}>
             <motion.button 
               initial={{ opacity: 0, x: -20 }}
               animate={{ opacity: 1, x: 0 }}
               transition={{ delay: 0.8 + (i * 0.1) }}
               className="w-14 h-14 rounded-full bg-white border border-border flex items-center justify-center text-muted-foreground hover:bg-primary hover:text-white transition-all shadow-xl group"
             >
               <social.icon size={20} />
             </motion.button>
           </Magnetic>
         ))}
      </aside>

      {/* 2. Article Hero Header */}
      <section className="relative pt-48 pb-24 overflow-hidden bg-muted/20">
        <div className="container mx-auto px-6 max-w-5xl relative z-10">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Link 
              href="/blogs" 
              className="inline-flex items-center gap-2 text-primary font-bold text-sm mb-12 group"
            >
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all">
                <ArrowLeft size={14} />
              </div>
              Back to Stories
            </Link>
          </motion.div>
          
          <div className="space-y-10">
            <motion.div 
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex items-center gap-4 text-primary font-black text-xs uppercase tracking-[0.4em]"
            >
              <span className="bg-primary/10 px-4 py-1.5 rounded-full">{post.category}</span>
              <span className="w-1.5 h-1.5 rounded-full bg-primary/20" />
              <span className="text-muted-foreground">{post.date}</span>
            </motion.div>
            
            <SplitText 
              text={post.title} 
              className="font-heading text-5xl md:text-8xl font-bold text-foreground leading-[0.9] tracking-tighter" 
            />
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="flex flex-wrap items-center gap-10 pt-6"
            >
              <div className="flex items-center gap-4">
                <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-white shadow-xl">
                  <Image src="/farm_family_legacy_1778479708102.png" alt={post.author} fill className="object-cover" />
                </div>
                <div>
                  <p className="text-lg font-black text-foreground leading-tight">{post.author}</p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary">{post.authorRole}</p>
                </div>
              </div>
              <div className="h-12 w-px bg-border hidden sm:block" />
              <div className="flex items-center gap-3 text-muted-foreground text-sm font-bold">
                <div className="w-10 h-10 rounded-full bg-white border border-border flex items-center justify-center text-primary shadow-sm">
                  <Clock size={18} />
                </div>
                {post.readingTime} Reading Time
              </div>
            </motion.div>
          </div>
        </div>

        {/* Hero Background Accents */}
        <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3" />
      </section>

      {/* Main Content Area */}
      <div className="container mx-auto px-6 max-w-5xl py-24 grid grid-cols-1 lg:grid-cols-12 gap-24">
        
        <main className="lg:col-span-8 space-y-20">
          {/* 3. AI Summary Box */}
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-white border border-border p-10 md:p-14 rounded-[60px] shadow-2xl relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl group-hover:scale-150 transition-transform duration-1000" />
            
            <div className="space-y-8 relative z-10">
              <div className="flex items-center gap-4 text-primary">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 flex items-center justify-center">
                  <PlayCircle size={28} />
                </div>
                <h3 className="font-heading text-2xl font-bold tracking-tight">The Essence</h3>
              </div>
              <ul className="grid gap-6">
                {post.summary.map((point, i) => (
                  <motion.li 
                    key={i} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.2 + (i * 0.1) }}
                    className="flex items-start gap-4"
                  >
                    <div className="w-6 h-6 rounded-full bg-primary/10 text-primary flex items-center justify-center shrink-0 mt-1">
                      <CheckCircle size={14} />
                    </div>
                    <p className="text-muted-foreground font-medium text-lg leading-relaxed">{point}</p>
                  </motion.li>
                ))}
              </ul>
            </div>
          </motion.div>

          {/* Featured Image with Parallax */}
          <div ref={containerRef} className="relative aspect-[16/10] rounded-[60px] overflow-hidden shadow-[0_40px_80px_-20px_rgba(0,0,0,0.15)] border border-border group">
            <motion.div style={{ scale: imgScale }} className="w-full h-full">
              <Image 
                src={post.image} 
                alt={post.title} 
                fill 
                className="object-cover group-hover:brightness-110 transition-all duration-1000" 
              />
            </motion.div>
          </div>

          {/* 4. Article Body Text */}
          <article className="prose prose-xl prose-primary max-w-none prose-headings:font-heading prose-headings:font-bold prose-headings:tracking-tighter prose-p:text-muted-foreground/80 prose-p:leading-[1.8] prose-p:font-medium prose-strong:text-foreground prose-blockquote:border-primary prose-blockquote:bg-primary/5 prose-blockquote:p-8 prose-blockquote:rounded-[32px] prose-blockquote:not-italic">
             <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
               In today's fast-paced world, the food on our table is often the last thing we question. 
               However, when it comes to milk — a staple for every child and elderly member in the family — 
               the stakes are significantly higher. The purity of what we consume daily forms the foundation 
               of our long-term health.
             </motion.p>
             
             <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
                The Hidden Risks in Modern Dairy
             </motion.h2>
             <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
               Traditional dairy supply chains often prioritize quantity over quality. This leads to 
               practices that compromise the natural integrity of milk. From antibiotic residues to 
               adulteration, the risks are real and widespread. 
             </motion.p>

             {/* 5. In-Article Product Placement */}
             {post.relatedProductId && (
               <motion.div 
                 initial={{ opacity: 0, scale: 0.95 }}
                 whileInView={{ opacity: 1, scale: 1 }}
                 className="my-20 p-12 bg-muted border border-border rounded-[60px] flex flex-col md:flex-row items-center gap-12 not-prose shadow-xl group"
               >
                 <PerspectiveCard className="shrink-0">
                    <div className="relative w-40 h-40 rounded-3xl overflow-hidden shadow-2xl">
                      <Image src="/featured_dairy_products_1778479813460.png" alt="Product" fill className="object-cover" />
                    </div>
                 </PerspectiveCard>
                 <div className="space-y-4 text-center md:text-left flex-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-primary">Limited Batch Availability</p>
                    <h4 className="font-heading text-3xl font-bold text-foreground">Switch to Tested Purity</h4>
                    <p className="text-lg text-muted-foreground font-medium leading-relaxed">Experience the same purity discussed in this article. Zero Aflatoxin, 100% Fresh.</p>
                 </div>
                 <Magnetic>
                    <Button className="h-20 px-10 rounded-2xl gap-3 font-black text-lg bg-primary shadow-2xl shadow-primary/20 whitespace-nowrap group-hover:scale-105 transition-transform">
                      <ShoppingBag size={20} />
                      Quick Add
                    </Button>
                 </Magnetic>
               </motion.div>
             )}

             <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
               Our approach at Healthy Life is different. We believe that technology should be used 
               to protect nature, not alter it. By implementing precision testing at the very first 
               point of collection, we eliminate risks before they ever enter our processing hubs.
             </motion.p>
             
             {/* Call-out Box */}
             <motion.div 
               initial={{ opacity: 0, scale: 0.95 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="p-12 bg-primary rounded-[50px] text-white my-20 shadow-2xl relative overflow-hidden"
             >
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-white/5 rounded-full translate-y-1/2 translate-x-1/2 blur-3xl" />
                <h4 className="font-heading text-3xl font-bold mb-4 relative z-10 tracking-tight">Pro-Tip: The Temperature Rule</h4>
                <p className="text-xl text-white/80 font-medium leading-relaxed relative z-10">
                  Always store your milk at 4°C or below. For every 2-degree increase in storage 
                  temperature, the shelf life of fresh milk decreases by 25%.
                </p>
             </motion.div>

             <motion.p initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}>
               As we move forward, our goal remains clear: to bridge the gap between rural farming 
               excellence and urban health needs. Every bottle delivered is a testament to this 
               commitment.
             </motion.p>
          </article>

          {/* 6. Author Bio */}
          <div className="pt-24 border-t border-border mt-32">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="bg-muted/30 p-12 rounded-[60px] border border-border flex flex-col md:flex-row items-center gap-12 group"
            >
               <PerspectiveCard className="shrink-0">
                 <div className="w-32 h-32 rounded-full bg-primary/10 flex items-center justify-center text-primary border-4 border-white shadow-2xl">
                    <UserRound size={60} />
                 </div>
               </PerspectiveCard>
               <div className="space-y-4 text-center md:text-left">
                  <div className="space-y-1">
                    <h4 className="font-heading text-3xl font-bold text-foreground">{post.author}</h4>
                    <p className="text-primary font-black text-xs uppercase tracking-widest">{post.authorRole}</p>
                  </div>
                  <p className="text-lg text-muted-foreground leading-relaxed font-medium">
                    With over 15 years of experience in dairy science and farm management, {post.author.split(' ')[0]} 
                    is dedicated to restoring the purity of traditional dairy through modern precision.
                  </p>
               </div>
            </motion.div>
          </div>
        </main>

        {/* Sidebar / Related Posts */}
        <aside className="lg:col-span-4 space-y-12">
           <div className="bg-white border border-border rounded-[60px] p-10 sticky top-32 shadow-xl">
              <h4 className="font-heading text-2xl font-bold mb-10 text-foreground tracking-tight">Related Stories</h4>
              <div className="space-y-10">
                {relatedPosts.map((r, i) => (
                  <motion.div
                    key={r.id}
                    initial={{ opacity: 0, x: 10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.1 }}
                  >
                    <Link href={`/blogs/${r.id}`} className="group flex gap-6">
                      <div className="relative w-24 h-24 rounded-3xl overflow-hidden shrink-0 shadow-lg border border-border">
                        <Image src={r.image} alt={r.title} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                      </div>
                      <div className="space-y-2 flex-1">
                        <p className="text-[10px] font-black uppercase tracking-widest text-primary">{r.category}</p>
                        <h5 className="font-bold text-base text-foreground line-clamp-2 leading-tight group-hover:text-primary transition-colors">{r.title}</h5>
                      </div>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <Button variant="link" className="w-full mt-12 text-primary font-black text-xs uppercase tracking-widest border-t border-border pt-10 h-auto group" asChild>
                 <Link href="/blogs">
                    Explore All Blogs <ArrowRight size={14} className="ml-2 group-hover:translate-x-1 transition-transform" />
                 </Link>
              </Button>
           </div>
           
           <motion.div 
             initial={{ opacity: 0, y: 30 }}
             whileInView={{ opacity: 1, y: 0 }}
             className="bg-primary rounded-[60px] p-12 text-white space-y-8 relative overflow-hidden shadow-2xl"
           >
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2 blur-2xl" />
              <div className="space-y-4 relative z-10">
                <h4 className="font-heading text-3xl font-bold leading-[1.1] tracking-tight">Stay Fresh, <br /> Stay Informed</h4>
                <p className="text-white/60 text-lg font-medium leading-relaxed">Join 5,000+ health enthusiasts who receive our weekly farm updates.</p>
              </div>
              <form className="space-y-4 relative z-10">
                <input type="email" placeholder="Email Address" className="w-full h-16 px-6 rounded-2xl bg-white/10 border border-white/20 text-white placeholder:text-white/40 focus:outline-none focus:border-secondary transition-all font-medium" />
                <Magnetic>
                  <Button className="w-full h-16 rounded-2xl bg-secondary text-primary hover:bg-secondary/90 font-black text-lg shadow-xl shadow-black/20">Subscribe Now</Button>
                </Magnetic>
              </form>
           </motion.div>
        </aside>

      </div>

      {/* 8. Bottom Sticky CTA (Mobile) */}
      <motion.div 
        initial={{ y: 100 }}
        animate={{ y: 0 }}
        transition={{ delay: 2 }}
        className="fixed bottom-8 left-6 right-6 z-50 lg:hidden"
      >
        <Magnetic>
          <Button className="w-full h-20 rounded-[32px] shadow-[0_20px_50px_rgba(0,0,0,0.2)] text-xl font-black flex items-center justify-between px-10 bg-primary hover:bg-primary/95 group" asChild>
             <Link href="/subscribe">
               <span className="tracking-tight">Get Fresh Milk Tomorrow</span>
               <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-primary transition-all">
                 <ArrowRight size={20} />
               </div>
             </Link>
          </Button>
        </Magnetic>
      </motion.div>
    </div>
  );
}

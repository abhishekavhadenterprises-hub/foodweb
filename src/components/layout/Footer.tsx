"use client";

import Link from "next/link";
import { Mail, Phone, MapPin, Globe, Share2, MessageCircle, ArrowRight, Sparkles, ChevronUp } from "lucide-react";
import { motion, useScroll, useTransform } from "motion/react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useRef } from "react";

const footerLinks = {
  quickLinks: [
    { name: "Home", href: "/" },
    { name: "About Us", href: "/about" },
    { name: "Why Choose Us", href: "/why-us" },
    { name: "Quality & Sourcing", href: "/quality" },
    { name: "Blogs", href: "/blogs" },
    { name: "Contact Us", href: "/contact" },
  ],
  business: [
    { name: "For Businesses", href: "/partner" },
    { name: "Bulk Supply", href: "/partner" },
    { name: "Become a Partner", href: "/partner" },
  ],
  policies: [
    { name: "Privacy Policy", href: "/policies/privacy-policy" },
    { name: "Terms & Conditions", href: "/policies/terms-and-conditions" },
    { name: "Shipping Policy", href: "/policies/shipping-policy" },
  ],
};

const socialLinks = [
  { icon: Globe, href: "#", label: "Website", color: "hover:text-blue-500" },
  { icon: Share2, href: "#", label: "Share", color: "hover:text-emerald-500" },
  { icon: MessageCircle, href: "#", label: "WhatsApp", color: "hover:text-green-500" },
];

export function Footer() {
  const footerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: footerRef,
    offset: ["start end", "end end"]
  });

  const signatureX = useTransform(scrollYProgress, [0, 1], ["-10%", "0%"]);
  const opacity = useTransform(scrollYProgress, [0.8, 1], [0, 1]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer ref={footerRef} className="relative bg-background pt-40 pb-16 overflow-hidden border-t border-border/40">
      {/* 1. Elite Background Accents */}
      <div className="absolute top-0 left-0 w-full h-px bg-linear-to-r from-transparent via-primary/20 to-transparent" />
      <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[140%] h-48 bg-primary/5 rounded-[100%] blur-3xl opacity-50" />
      
      {/* Parallax Branding */}
      <motion.div 
        style={{ x: signatureX }}
        className="absolute bottom-20 left-0 text-foreground/[0.05] font-heading text-[25vw] font-bold select-none pointer-events-none tracking-tighter uppercase whitespace-nowrap leading-none"
      >
        Healthy Life
      </motion.div>

      <div className="container relative z-10 mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 lg:gap-32 mb-32">
          
          {/* Brand & Newsletter Hub */}
          <div className="lg:col-span-5 space-y-16">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/5 rounded-full border border-primary/10"
              >
                <div className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
                <span className="text-primary font-bold tracking-[0.4em] uppercase text-[9px]">Est. 1994 &bull; Pure Legacy</span>
              </motion.div>
              
              <h3 className="font-heading text-5xl md:text-7xl font-bold text-foreground leading-[0.85] tracking-tighter">
                Redefining <br />
                <span className="text-primary italic font-medium">Daily Rituals.</span>
              </h3>
              
              <p className="text-foreground/40 text-lg md:text-xl font-medium leading-relaxed max-w-md">
                Experience the world's most honest dairy, delivered from our 
                heritage farms directly to your doorstep.
              </p>
            </div>

            <div className="space-y-6">
              <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.5em]">Join the Fresh Circle</h4>
              <div className="relative group max-w-md">
                <input 
                  type="email" 
                  placeholder="Your elite email" 
                  className="w-full bg-white/40 backdrop-blur-xl border border-border/50 rounded-2xl h-20 px-8 pr-20 focus:outline-none focus:border-primary/50 focus:ring-4 focus:ring-primary/5 transition-all font-medium text-lg"
                />
                <button className="absolute right-3 top-3 w-14 h-14 rounded-xl bg-primary text-white flex items-center justify-center hover:scale-105 transition-transform group-hover:shadow-[0_10px_20px_-5px_rgba(var(--primary),0.3)]">
                  <ArrowRight size={24} />
                </button>
              </div>
            </div>
          </div>

          {/* Navigation & Contact Bento */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-16">
            <div className="space-y-10">
              <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.5em]">Navigation</h4>
              <ul className="space-y-5">
                {footerLinks.quickLinks.map((link) => (
                  <li key={link.name}>
                    <Link href={link.href} className="text-foreground/40 font-bold text-sm hover:text-primary transition-all flex items-center gap-3 group">
                      <div className="w-1.5 h-[1px] bg-primary scale-x-0 group-hover:scale-x-100 origin-left transition-transform" />
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-10">
              <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.5em]">Contact Hub</h4>
              <ul className="space-y-10">
                {[
                  { icon: Phone, label: "Call Us", val: "+91 9850058880" },
                  { icon: Mail, label: "Email Us", val: "healthyfoods.dapur@gmail.com" },
                  { icon: MapPin, label: "Visit Us", val: "Sinnar, Nashik, India" },
                ].map((item, i) => (
                  <li key={i} className="flex gap-5 group cursor-default">
                    <div className="w-12 h-12 rounded-2xl bg-primary/5 border border-primary/10 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <item.icon size={20} />
                    </div>
                    <div className="space-y-1">
                      <p className="text-[9px] font-bold text-foreground/20 uppercase tracking-widest">{item.label}</p>
                      <p className="text-sm font-bold text-foreground/70">{item.val}</p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-10">
              <h4 className="text-[10px] font-bold text-primary uppercase tracking-[0.5em]">Socials</h4>
              <div className="grid grid-cols-1 gap-4">
                {socialLinks.map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    whileHover={{ x: 10 }}
                    className={cn(
                      "flex items-center justify-between p-4 rounded-2xl bg-primary/5 border border-primary/10 group transition-all",
                      social.color
                    )}
                  >
                    <div className="flex items-center gap-4">
                      <social.icon size={18} className="text-foreground/40 group-hover:text-current" />
                      <span className="text-xs font-bold text-foreground/40 group-hover:text-foreground">{social.label}</span>
                    </div>
                    <ArrowRight size={14} className="opacity-0 group-hover:opacity-100 -translate-x-2 group-hover:translate-x-0 transition-all" />
                  </motion.a>
                ))}
              </div>
              
              <div className="pt-6">
                 <div className="p-6 rounded-3xl bg-secondary/10 border border-secondary/20 space-y-3 relative overflow-hidden group">
                    <Sparkles className="absolute -top-2 -right-2 w-12 h-12 text-secondary/20 group-hover:rotate-45 transition-transform duration-700" />
                    <p className="text-[10px] font-bold text-secondary uppercase tracking-widest">Certified Quality</p>
                    <p className="text-xs font-bold text-foreground/60 leading-relaxed">Daily Lab Tested & Verified for 100% Purity.</p>
                 </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar: Elegant Closure */}
        <div className="pt-16 border-t border-border/40 flex flex-col md:flex-row justify-between items-center gap-12 relative">
          {/* Scroll to Top (Magnetic) */}
          <button 
            onClick={scrollToTop}
            className="absolute -top-10 left-1/2 -translate-x-1/2 w-20 h-20 bg-background border border-border/60 rounded-full flex flex-col items-center justify-center gap-1 group hover:border-primary/40 transition-all shadow-sm"
          >
            <ChevronUp size={20} className="text-foreground/30 group-hover:text-primary group-hover:-translate-y-1 transition-all" />
            <span className="text-[8px] font-bold text-foreground/20 uppercase tracking-widest group-hover:text-primary">Top</span>
          </button>

          <div className="flex flex-col md:flex-row items-center gap-6 md:gap-12 text-[10px] font-bold text-foreground/20 uppercase tracking-[0.3em]">
             <p>© {new Date().getFullYear()} Healthy Life</p>
             <Link href="/policies/privacy-policy" className="hover:text-primary transition-colors">Privacy</Link>
             <Link href="/policies/terms-and-conditions" className="hover:text-primary transition-colors">Terms</Link>
          </div>

          <div className="flex items-center gap-4">
             <div className="flex -space-x-3">
                {[1,2,3].map(i => (
                  <div key={i} className="w-10 h-10 rounded-full border-4 border-background bg-primary/10" />
                ))}
             </div>
             <div className="space-y-0.5">
                <p className="text-xs font-bold text-foreground/60">Elite Community</p>
                <p className="text-[10px] font-bold text-primary uppercase tracking-widest">5k+ Active Families</p>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

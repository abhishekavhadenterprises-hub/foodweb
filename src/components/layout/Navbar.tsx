"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useState, useEffect } from "react";
import { motion, AnimatePresence, useScroll, useSpring } from "motion/react";
import { Menu, X, ArrowRight, Sparkles, ShoppingBag } from "lucide-react";
import Magnetic from "@/components/ui/motion/Magnetic";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Why Us", href: "/why-us" },
  { name: "About", href: "/about" },
  { name: "Quality", href: "/quality" },
  { name: "Blogs", href: "/blogs" },
  { name: "Partners", href: "/partner" },
];

export function Navbar() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-all duration-700 flex justify-center pointer-events-none",
          isScrolled ? "pt-4 px-6" : "pt-0 px-0"
        )}
      >
        <nav
          className={cn(
            "relative flex items-center justify-between w-full transition-all duration-700 pointer-events-auto",
            isScrolled 
              ? "max-w-7xl px-8 py-4 bg-white/70 backdrop-blur-3xl border border-black/5 rounded-[40px] shadow-[0_32px_64px_-16px_rgba(0,0,0,0.1)]" 
              : "max-w-full px-12 py-8 bg-transparent rounded-none"
          )}
        >
          {/* Logo Section */}
          <Link href="/" className="group flex items-center gap-3 relative z-10">
            <div className="w-10 h-10 bg-primary rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:rotate-12 transition-transform duration-500">
               <Sparkles size={20} />
            </div>
            <span className={cn(
              "font-heading text-2xl font-bold tracking-tighter transition-colors duration-500",
              isScrolled ? "text-primary" : "text-primary"
            )}>
              Healthy Life
            </span>
          </Link>

          {/* Desktop Links with Sliding Indicator */}
          <div className="hidden lg:flex items-center gap-2 bg-muted/20 p-1.5 rounded-full border border-black/5">
            {navLinks.map((link) => {
              const isActive = pathname === link.href;
              return (
                <Magnetic key={link.name}>
                  <Link
                    href={link.href}
                    className={cn(
                      "relative px-6 py-2.5 text-[13px] font-black uppercase tracking-widest transition-colors duration-500",
                      isActive 
                        ? (isScrolled ? "text-primary" : "text-primary") 
                        : (isScrolled ? "text-foreground/50 hover:text-foreground" : "text-foreground/40 hover:text-primary")
                    )}
                  >
                    {isActive && (
                      <motion.div
                        layoutId="nav-pill"
                        className="absolute inset-0 bg-white rounded-full shadow-sm border border-black/5"
                        transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                      />
                    )}
                    <span className="relative z-10">{link.name}</span>
                  </Link>
                </Magnetic>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-6">
             <Link href="/contact" className={cn(
               "text-[13px] font-black uppercase tracking-widest transition-colors duration-500",
               isScrolled ? "text-foreground/50 hover:text-primary" : "text-foreground/40 hover:text-primary"
             )}>
               Contact
             </Link>
             <Link href="/cart" className="relative group">
                <div className={cn(
                  "p-3 rounded-full border transition-all duration-500",
                  isScrolled ? "bg-muted/30 border-black/5 text-primary" : "bg-white/10 border-white/20 text-primary"
                )}>
                  <ShoppingBag size={20} />
                </div>
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-secondary text-secondary-foreground text-[10px] font-bold rounded-full flex items-center justify-center border-2 border-background">
                  3
                </span>
             </Link>
             <Magnetic>
                <Button className="h-14 px-8 rounded-full bg-primary text-white font-bold shadow-xl hover:shadow-primary/20 transition-all group overflow-hidden relative">
                   <span className="relative z-10 flex items-center gap-2">
                     Subscribe <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                   </span>
                   <motion.div 
                     className="absolute inset-0 bg-secondary"
                     initial={{ y: "100%" }}
                     whileHover={{ y: 0 }}
                     transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                   />
                </Button>
             </Magnetic>
          </div>

          {/* Mobile Menu Toggle */}
          <button 
            onClick={() => setIsMobileMenuOpen(true)}
            className="lg:hidden w-12 h-12 flex items-center justify-center rounded-2xl bg-muted/20 border border-black/5 text-primary"
          >
            <Menu size={24} />
          </button>

          {/* Scroll Progress Bar (Inside Nav Pill) */}
          {isScrolled && (
            <motion.div 
              style={{ scaleX }}
              className="absolute bottom-0 left-12 right-12 h-[2px] bg-secondary origin-left rounded-full z-20" 
            />
          )}
        </nav>
      </motion.header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-white flex flex-col p-8"
          >
            <div className="flex items-center justify-between mb-20">
               <span className="font-heading text-2xl font-bold text-primary tracking-tighter">Healthy Life</span>
               <button 
                 onClick={() => setIsMobileMenuOpen(false)}
                 className="w-14 h-14 flex items-center justify-center rounded-full bg-muted border border-black/5"
               >
                 <X size={24} />
               </button>
            </div>
            
            <div className="space-y-8">
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="text-5xl font-bold tracking-tighter text-foreground hover:text-primary transition-colors"
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="mt-auto space-y-6">
               <div className="h-[1px] bg-border w-full" />
               <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-muted-foreground">© 2024 Healthy Life Dairy</p>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-full bg-muted" />
                    <div className="w-10 h-10 rounded-full bg-muted" />
                  </div>
               </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

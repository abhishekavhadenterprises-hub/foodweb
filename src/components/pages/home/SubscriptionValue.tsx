"use client";

import { CheckCircle2, Calendar, MousePointerClick, RefreshCw, ArrowRight, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";

const features = [
  {
    icon: Calendar,
    title: "Daily Doorstep Delivery",
    desc: "Your fresh milk arrives before 9 AM, every single morning without fail.",
    accent: "bg-amber-400"
  },
  {
    icon: MousePointerClick,
    title: "Flexible Quantity",
    desc: "Need an extra liter for guests? Change it with one click on our app.",
    accent: "bg-blue-400"
  },
  {
    icon: RefreshCw,
    title: "Pause & Resume",
    desc: "Going on vacation? Pause your delivery and resume anytime instantly.",
    accent: "bg-emerald-400"
  },
  {
    icon: CheckCircle2,
    title: "Hassle-free Billing",
    desc: "Clear monthly invoices with transparent digital tracking and easy payments.",
    accent: "bg-purple-400"
  },
];

export function SubscriptionValue() {
  return (
    <section className="py-40 bg-primary text-white overflow-hidden relative">
      {/* 1. Immersive Background Elements */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-white/[0.03] rounded-full -translate-y-1/2 translate-x-1/2 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-secondary/[0.05] rounded-full translate-y-1/2 -translate-x-1/2 blur-[100px] pointer-events-none" />

      {/* Moving Light Leak */}
      <motion.div
        animate={{
          x: [0, 100, 0],
          y: [0, 50, 0],
          opacity: [0.1, 0.2, 0.1]
        }}
        transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
        className="absolute top-1/4 left-1/3 w-96 h-96 bg-secondary/10 blur-[150px] rounded-full pointer-events-none"
      />

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-20 items-center">

          {/* 2. Left Column: Persuasive Content */}
          <div className="lg:col-span-5 space-y-12">
            <div className="space-y-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="inline-flex items-center gap-3 px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10"
              >
                <Sparkles size={14} className="text-secondary" />
                <span className="text-secondary font-bold tracking-[0.4em] uppercase text-[10px]">Premium Lifestyle</span>
              </motion.div>

              <motion.h2
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="font-heading text-6xl md:text-8xl font-bold leading-[0.9] tracking-tight"
              >
                Never Run Out of <br />
                <span className="text-secondary italic font-medium">Pure Freshness.</span>
              </motion.h2>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.2 }}
                className="text-xl text-white/60 leading-relaxed font-medium max-w-xl"
              >
                Experience the ultimate peace of mind. Set your preferences once
                and enjoy the world's purest dairy delivered before your first alarm.
              </motion.p>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.4 }}
              className="flex flex-col sm:flex-row gap-6"
            >
              <Button size="lg" className="h-20 px-12 rounded-2xl bg-secondary text-primary hover:bg-secondary/90 font-bold text-xl shadow-[0_20px_40px_-10px_rgba(var(--secondary),0.3)] group">
                Join the Club <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
              </Button>
              <div className="flex flex-col justify-center">
                <p className="text-sm font-bold">5,000+ Families</p>
                <p className="text-xs text-white/40 font-medium">Already subscribed in Mumbai</p>
              </div>
            </motion.div>
          </div>

          {/* 3. Right Column: Feature Grid (Premium Cards) */}
          <div className="lg:col-span-7">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 md:gap-8">
              {features.map((feature, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.1 }}
                  whileHover={{ y: -10, rotateZ: i % 2 === 0 ? -1 : 1 }}
                  className="relative p-10 rounded-[3rem] bg-white/5 backdrop-blur-2xl border border-white/10 hover:bg-white/[0.08] hover:border-white/20 transition-all duration-500 group overflow-hidden"
                >
                  {/* Subtle Background Icon */}
                  <feature.icon className="absolute -bottom-6 -right-6 w-32 h-32 opacity-[0.03] group-hover:scale-125 transition-transform duration-1000" />

                  <div className="relative z-10 space-y-8">
                    <div className={cn(
                      "w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-lg transition-transform duration-500 group-hover:scale-110 group-hover:rotate-12",
                      "bg-white/10 border border-white/10"
                    )}>
                      <feature.icon size={28} className="text-secondary" />
                    </div>

                    <div className="space-y-4">
                      <h4 className="font-heading text-2xl font-bold group-hover:text-secondary transition-colors leading-tight">
                        {feature.title}
                      </h4>
                      <p className="text-base text-white/50 leading-relaxed font-medium">
                        {feature.desc}
                      </p>
                    </div>

                    <div className="pt-4 opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all duration-500">
                      <div className="h-[2px] w-12 bg-secondary" />
                    </div>
                  </div>

                  {/* Top Corner Accent */}
                  <div className={cn("absolute top-6 right-6 w-2 h-2 rounded-full opacity-40", feature.accent)} />
                </motion.div>
              ))}
            </div>
          </div>

        </div>

        {/* 4. Bottom Trust Strip (Elite Style) */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="mt-32 pt-16 border-t border-white/5 flex flex-wrap justify-center lg:justify-between items-center gap-12"
        >
          <div className="flex items-center gap-6 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer">
            <span className="text-2xl font-heading font-bold italic tracking-tighter">SafeMilk Labs</span>
          </div>
          <div className="flex items-center gap-6 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer">
            <span className="text-2xl font-heading font-bold italic tracking-tighter">PureOrganic Certified</span>
          </div>
          <div className="flex items-center gap-6 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer">
            <span className="text-2xl font-heading font-bold italic tracking-tighter">Mumbai EcoTrust</span>
          </div>
          <div className="flex items-center gap-6 grayscale opacity-30 hover:grayscale-0 hover:opacity-100 transition-all duration-500 cursor-pointer">
            <span className="text-2xl font-heading font-bold italic tracking-tighter">Heritage Dairy Assured</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

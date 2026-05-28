"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring, useTransform } from "motion/react";
import { Clock, ShieldCheck, Sparkles, Package, Home, Droplets } from "lucide-react";
import { cn } from "@/lib/utils";

const steps = [
  {
    time: "3:30 AM",
    title: "Fresh Milking",
    desc: "Ethical milking starts early at our partner farms across the region.",
    icon: Clock,
  },
  {
    time: "5:30 AM",
    title: "Quality Testing",
    desc: "Rigorous 24-point purity check for fat, SNF, and zero adulterants.",
    icon: ShieldCheck,
  },
  {
    time: "7:00 AM",
    title: "Pasteurization",
    desc: "Controlled heating to ensure absolute safety while preserving nutrients.",
    icon: Sparkles,
  },
  {
    time: "8:00 AM",
    title: "Sterile Packing",
    desc: "Chilled and packed in sterilized glass bottles for peak freshness.",
    icon: Package,
  },
  {
    time: "9:00 AM",
    title: "Fast Delivery",
    desc: "Cold-chain logistics delivering directly to your door before breakfast.",
    icon: Home,
  },
];

export function Timeline() {
  const targetRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: targetRef,
    offset: ["start center", "end center"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  // Animation for the traveler drop
  const travelerY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  const dropOpacity = useTransform(scrollYProgress, [0, 0.05, 0.95, 1], [0, 1, 1, 0]);

  return (
    <section ref={targetRef} className="relative py-32 bg-background overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-linear-to-l from-primary/5 to-transparent pointer-events-none" />

      <div className="container relative z-10 mx-auto px-6">
        {/* Header */}
        <div className="max-w-3xl mb-32">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="flex items-center gap-3 mb-6"
          >
            <div className="h-[2px] w-12 bg-primary" />
            <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs">Unbroken Cold Chain</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-heading text-5xl md:text-7xl font-bold text-foreground leading-[0.9] tracking-tight mb-8"
          >
            The Journey <br />
            <span className="text-primary italic font-medium">of Purity.</span>
          </motion.h2>
        </div>

        {/* Fully Animated Vertical Timeline */}
        <div className="relative max-w-5xl mx-auto min-h-[1000px]">

          {/* 1. The Drawing Line (Path) */}
          <div className="absolute left-8 md:left-1/2 top-0 bottom-0 w-[2px] bg-primary/10 -translate-x-1/2">
            {/* The "Filling" Line */}
            <motion.div
              style={{ scaleY, originY: 0 }}
              className="absolute inset-0 bg-linear-to-b from-primary via-secondary to-primary shadow-[0_0_15px_rgba(var(--primary),0.5)]"
            />

            {/* The Traveling Drop */}
            <motion.div
              style={{ top: travelerY, opacity: dropOpacity }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 z-30"
            >
              <div className="relative">
                <div className="absolute inset-0 bg-primary/40 blur-xl rounded-full" />
                <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center text-white shadow-2xl border-2 border-white">
                  <Droplets size={20} className="animate-pulse" />
                </div>
              </div>
            </motion.div>
          </div>

          {/* 2. Timeline Steps */}
          <div className="space-y-40">
            {steps.map((step, i) => (
              <TimelineItem
                key={i}
                step={step}
                index={i}
                isLeft={i % 2 === 0}
                scrollYProgress={scrollYProgress}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TimelineItem({ step, index, isLeft, scrollYProgress }: {
  step: typeof steps[0],
  index: number,
  isLeft: boolean,
  scrollYProgress: any
}) {
  const itemRef = useRef(null);

  // Calculate when this item should "activate" based on scroll
  const stepStart = index / steps.length;
  const stepEnd = (index + 1) / steps.length;

  const opacity = useTransform(scrollYProgress, [stepStart - 0.1, stepStart, stepEnd], [0, 1, 1]);
  const scale = useTransform(scrollYProgress, [stepStart - 0.1, stepStart, stepEnd], [0.8, 1, 1]);
  const x = useTransform(
    scrollYProgress,
    [stepStart - 0.1, stepStart, stepEnd],
    [isLeft ? -50 : 50, 0, 0]
  );

  return (
    <div ref={itemRef} className="relative flex items-center justify-start md:justify-center w-full">
      {/* Node on the line */}
      <motion.div
        style={{ scale }}
        className="absolute left-8 md:left-1/2 -translate-x-1/2 w-4 h-4 rounded-full bg-white border-4 border-primary z-20 shadow-[0_0_15px_rgba(var(--primary),0.5)]"
      />

      {/* Content Card */}
      <motion.div
        style={{ opacity, scale, x }}
        className={cn(
          "w-[calc(100%-80px)] md:w-[40%] ml-20 md:ml-0 p-8 rounded-[2.5rem] bg-white/40 backdrop-blur-xl border border-white/60 shadow-[0_20px_40px_-10px_rgba(0,0,0,0.05)] hover:shadow-2xl transition-shadow duration-500 group",
          isLeft ? "md:mr-[60%] md:text-right" : "md:ml-[60%]"
        )}
      >
        <div className={cn(
          "flex items-center gap-4 mb-6",
          isLeft ? "md:flex-row-reverse" : "flex-row"
        )}>
          <div className="w-12 h-12 rounded-2xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500">
            <step.icon size={24} />
          </div>
          <div>
            <p className="text-[10px] font-bold text-primary uppercase tracking-[0.3em]">{step.time}</p>
            <h4 className="font-heading text-xl md:text-2xl font-bold text-foreground">{step.title}</h4>
          </div>
        </div>

        <p className="text-sm md:text-base text-foreground/50 font-medium leading-relaxed">
          {step.desc}
        </p>

        {/* Decorative Indicator */}
        <div className={cn(
          "absolute top-1/2 -translate-y-1/2 w-8 h-[2px] bg-primary/10 hidden md:block",
          isLeft ? "-right-8" : "-left-8"
        )} />
      </motion.div>
    </div>
  );
}

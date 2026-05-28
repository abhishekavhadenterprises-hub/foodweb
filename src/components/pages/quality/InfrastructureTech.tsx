"use client";

import { motion } from "motion/react";
import { Cpu, Thermometer, Shield, Zap, Layers, Maximize } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

export function InfrastructureTech() {
  const assets = [
    { icon: Cpu, label: "IoT Sensors", val: "Continuous Monitoring", desc: "Real-time biometric and environmental telemetry." },
    { icon: Thermometer, label: "Instant Chillers", val: "Plate Heat Exchange", desc: "Thermal shock reduction for nutrient preservation." },
    { icon: Shield, label: "Auto-Cleaning", val: "CIP Integration", desc: "Automated 'Clean-In-Place' sterile protocols." },
    { icon: Zap, label: "Backup Flow", val: "Zero-Downtime Grid", desc: "Dual-redundancy power and chilling systems." }
  ];

  return (
    <section className="py-48 bg-background relative overflow-hidden">
      {/* Background Technical Grid */}
      <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{ backgroundImage: 'linear-gradient(var(--border) 1px, transparent 1px), linear-gradient(90deg, var(--border) 1px, transparent 1px)', backgroundSize: '100px 100px' }} />
      
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-24 items-center">
          
          {/* Column 1: Technical Content */}
          <div className="lg:col-span-7 space-y-16">
            <div className="space-y-8">
              <div className="space-y-4">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  className="inline-flex items-center gap-3 px-4 py-1 bg-primary/5 rounded-full"
                >
                  <Layers className="text-primary w-4 h-4" />
                  <span className="text-primary text-[10px] font-black uppercase tracking-[0.5em]">System Architecture</span>
                </motion.div>
                <SplitText 
                  text="Precision Logistics." 
                  className="font-heading text-6xl md:text-[90px] font-bold text-foreground leading-[0.85] tracking-tighter" 
                />
              </div>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-2xl text-muted-foreground leading-relaxed font-medium max-w-2xl"
              >
                We've built a facility where dairy meets deep-tech. Our 
                infrastructure is designed to eliminate the 'Human Factor' 
                from the purity equation.
              </motion.p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
              {assets.map((item, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.7 + (i * 0.1) }}
                  className="group relative p-8 bg-white/40 backdrop-blur-3xl border border-border rounded-[40px] hover:border-primary/30 transition-all duration-500"
                >
                  <div className="space-y-6">
                    <div className="w-14 h-14 rounded-2xl bg-primary/5 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-white transition-all duration-500">
                      <item.icon size={28} />
                    </div>
                    <div className="space-y-2">
                      <p className="text-[10px] font-black uppercase tracking-widest text-primary/40">{item.label}</p>
                      <h4 className="text-2xl font-bold text-foreground tracking-tight">{item.val}</h4>
                      <p className="text-muted-foreground text-sm leading-relaxed font-medium">{item.desc}</p>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          {/* Column 2: The "Control Center" Visual */}
          <div className="lg:col-span-5 relative">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.5, ease: [0.16, 1, 0.3, 1] }}
              className="relative aspect-square bg-muted/30 rounded-[80px] border border-border flex items-center justify-center p-16 overflow-hidden"
            >
               {/* Technical Decorative Elements */}
               <div className="absolute inset-0 opacity-10">
                  <motion.div 
                    animate={{ rotate: 360 }}
                    transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-[2px] border-dashed border-primary rounded-full m-8"
                  />
                  <motion.div 
                    animate={{ rotate: -360 }}
                    transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                    className="absolute inset-0 border-[1px] border-primary/40 rounded-full m-24"
                  />
               </div>

               <div className="relative z-10 text-center space-y-8">
                 <div className="inline-flex items-center gap-3 px-6 py-2 bg-primary/10 rounded-full text-primary">
                    <Maximize size={16} className="animate-pulse" />
                    <span className="text-xs font-black uppercase tracking-widest">Active Core</span>
                 </div>
                 <div className="space-y-2">
                    <p className="text-7xl font-black text-foreground tracking-tighter">12h</p>
                    <p className="text-[10px] font-black text-muted-foreground uppercase tracking-[0.5em]">Milking to Delivery</p>
                 </div>
                 <div className="flex gap-2 justify-center">
                   {[1,2,3,4,5,6].map(i => (
                     <motion.div 
                        key={i} 
                        animate={{ height: [12, 32, 12] }}
                        transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                        className="w-1.5 bg-primary/20 rounded-full" 
                     />
                   ))}
                 </div>
               </div>
            </motion.div>

            {/* Floating Tag */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 bg-background border border-border p-6 rounded-3xl shadow-2xl flex items-center gap-4"
            >
               <div className="w-4 h-4 rounded-full bg-emerald-500 animate-pulse" />
               <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Network</p>
                  <p className="font-bold text-foreground">Operational</p>
               </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

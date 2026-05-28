"use client";

import { motion } from "motion/react";
import { Globe, MapPin, Activity } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

export function GeographicReach() {
  return (
    <section className="py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-24 items-center">
          
          <div className="space-y-16">
            <div className="space-y-8">
              <div className="space-y-4">
                 <motion.div
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/5 rounded-full text-primary"
                 >
                   <Globe size={16} className="animate-spin-slow" />
                   <span className="text-[10px] font-black uppercase tracking-[0.5em]">Expansion Engine</span>
                 </motion.div>
                 <SplitText 
                   text="The Network Effect." 
                   className="font-heading text-6xl md:text-[90px] font-bold text-foreground leading-[0.85] tracking-tighter" 
                 />
              </div>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="text-2xl text-muted-foreground leading-relaxed font-medium"
              >
                Our infrastructure is built for scale. From central processing 
                to hyper-local delivery, we've mapped the future of dairy.
              </motion.p>
            </div>

            <div className="grid grid-cols-2 gap-12">
               {[
                 { label: "Operating Hubs", val: "24" },
                 { label: "Delivery Fleets", val: "150+" },
                 { label: "Active Territories", val: "12" },
                 { label: "Daily Uptime", val: "99.9%" }
               ].map((stat, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, y: 20 }}
                   whileInView={{ opacity: 1, y: 0 }}
                   transition={{ delay: 0.7 + (i * 0.1) }}
                   className="space-y-2"
                 >
                    <p className="text-5xl font-black text-primary tabular-nums">{stat.val}</p>
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{stat.label}</p>
                 </motion.div>
               ))}
            </div>
          </div>

          <div className="relative">
            {/* Simulated Animated Map Visual */}
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              className="relative aspect-square bg-muted/30 rounded-[80px] border border-border flex items-center justify-center overflow-hidden"
            >
               {/* Technical Background Lines */}
               <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(var(--primary) 1px, transparent 1px)', backgroundSize: '40px 40px' }} />
               
               {/* Animated Pulse Points */}
               {[
                 { t: "10%", l: "30%" }, { t: "40%", l: "70%" }, { t: "70%", l: "20%" }, 
                 { t: "20%", l: "80%" }, { t: "80%", l: "60%" }
               ].map((point, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0 }}
                   whileInView={{ opacity: 1 }}
                   transition={{ delay: 1 + (i * 0.2) }}
                   style={{ top: point.t, left: point.l }}
                   className="absolute"
                 >
                    <div className="relative">
                       <div className="w-3 h-3 bg-primary rounded-full" />
                       <motion.div 
                         animate={{ scale: [1, 3], opacity: [0.5, 0] }}
                         transition={{ duration: 2, repeat: Infinity }}
                         className="absolute inset-0 bg-primary rounded-full"
                       />
                    </div>
                 </motion.div>
               ))}

               {/* Central Active Node */}
               <div className="relative z-10 text-center space-y-8 p-12 bg-white/40 backdrop-blur-3xl border border-white/20 rounded-[40px] shadow-2xl">
                  <Activity className="text-primary w-12 h-12 mx-auto" />
                  <div>
                     <p className="text-4xl font-black text-foreground">Active</p>
                     <p className="text-[10px] font-black text-muted-foreground uppercase tracking-widest">Network Status</p>
                  </div>
               </div>

               {/* Connection Lines (Simulated) */}
               <svg className="absolute inset-0 w-full h-full opacity-10 pointer-events-none">
                  <motion.path 
                    d="M 100,100 L 400,300 L 200,500" 
                    fill="none" 
                    stroke="var(--primary)" 
                    strokeWidth="2" 
                    strokeDasharray="10 10"
                    initial={{ pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    transition={{ duration: 3 }}
                  />
               </svg>
            </motion.div>

            {/* Floating Info Tag */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="absolute -top-10 -right-10 bg-white border border-border p-6 rounded-3xl shadow-2xl flex items-center gap-4"
            >
               <MapPin className="text-primary" />
               <div>
                  <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">New Territory</p>
                  <p className="font-bold text-foreground">Launch Dec 2024</p>
               </div>
            </motion.div>
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import { Building2, Truck, BarChart3, Activity, ArrowUpRight } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

export function B2BStrength() {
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
                    <Activity size={16} className="animate-pulse" />
                    <span className="text-[10px] font-black uppercase tracking-[0.5em]">Enterprise Engine</span>
                  </motion.div>
                  <SplitText 
                    text="The B2B Edge." 
                    className="font-heading text-6xl md:text-[90px] font-bold text-foreground leading-[0.8] tracking-tighter" 
                  />
               </div>
               <p className="text-2xl text-muted-foreground leading-relaxed font-medium">
                  We empower businesses with a robust, tech-enabled dairy supply chain 
                  designed for zero failure and maximum nutritional integrity.
               </p>
            </div>

            <div className="space-y-8 border-l-2 border-primary/10 pl-12">
               {[
                 { title: "Smart Logistics", desc: "Real-time route optimization and cold-chain monitoring.", icon: Truck },
                 { title: "Volume Scalability", desc: "Ability to scale from 100L to 50,000L daily within 24 hours.", icon: BarChart3 },
                 { title: "Audit Transparency", desc: "Open API for batch-level quality testing results.", icon: Building2 }
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.5 + (i * 0.1) }}
                   className="flex items-start gap-6 group"
                 >
                    <div className="w-12 h-12 bg-muted rounded-2xl flex items-center justify-center text-muted-foreground group-hover:bg-primary group-hover:text-white transition-all">
                       <item.icon size={24} />
                    </div>
                    <div className="space-y-1">
                       <h4 className="text-xl font-bold">{item.title}</h4>
                       <p className="text-muted-foreground font-medium">{item.desc}</p>
                    </div>
                 </motion.div>
               ))}
            </div>
          </div>

          <div className="relative">
             <motion.div 
               initial={{ opacity: 0, scale: 0.9 }}
               whileInView={{ opacity: 1, scale: 1 }}
               className="relative aspect-square bg-muted/30 rounded-[80px] border border-border overflow-hidden flex items-center justify-center"
             >
                {/* Technical Grid Visual */}
                <div className="absolute inset-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(var(--primary) 1px, transparent 1px)', backgroundSize: '30px 30px' }} />
                
                {/* Animated Chart Simulation */}
                <div className="relative z-10 w-3/4 h-3/4 bg-white/40 backdrop-blur-3xl border border-white/20 rounded-[40px] shadow-2xl p-12 flex flex-col justify-between">
                   <div className="flex items-center justify-between">
                      <div>
                         <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Network Uptime</p>
                         <p className="text-4xl font-black text-foreground">99.9%</p>
                      </div>
                      <div className="w-12 h-12 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                         <Activity size={24} />
                      </div>
                   </div>

                   <div className="space-y-4">
                      <div className="flex items-end gap-2 h-32">
                         {[40, 70, 45, 90, 65, 80, 50].map((h, i) => (
                           <motion.div 
                             key={i}
                             initial={{ height: 0 }}
                             whileInView={{ height: `${h}%` }}
                             transition={{ delay: 1 + (i * 0.1), duration: 1 }}
                             className="flex-1 bg-primary/20 rounded-t-lg relative group"
                           >
                              <div className="absolute inset-0 bg-primary opacity-0 group-hover:opacity-100 transition-opacity rounded-t-lg" />
                           </motion.div>
                         ))}
                      </div>
                      <p className="text-[10px] font-black text-center text-muted-foreground uppercase tracking-widest">Growth Analytics • Q1-Q4 2024</p>
                   </div>
                </div>

                {/* Floating Meta Tag */}
                <motion.div 
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 4, repeat: Infinity }}
                  className="absolute top-12 right-12 bg-white p-6 rounded-3xl shadow-2xl flex items-center gap-4 border border-border"
                >
                   <Building2 className="text-primary" />
                   <div>
                      <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground">Global Nodes</p>
                      <p className="font-bold text-foreground">Active Connection</p>
                   </div>
                </motion.div>
             </motion.div>

             <div className="mt-12">
                <Magnetic>
                   <button className="flex items-center gap-4 text-primary font-bold group">
                      Explore B2B Solutions <ArrowUpRight className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                   </button>
                </Magnetic>
             </div>
          </div>

        </div>
      </div>
    </section>
  );
}

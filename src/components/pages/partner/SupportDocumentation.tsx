"use client";

import { motion } from "motion/react";
import { FileText, Download, Shield, Scale, ChevronRight } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";

const docs = [
  { icon: FileText, title: "Brand Guidelines", size: "12MB", category: "Marketing" },
  { icon: Shield, title: "Quality Protocols", size: "4.5MB", category: "Compliance" },
  { icon: Scale, title: "Partner Agreement", size: "1.2MB", category: "Legal" },
  { icon: Download, title: "Sales Deck 2024", size: "28MB", category: "Sales" }
];

export function SupportDocumentation() {
  return (
    <section className="py-48 bg-primary relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-12 mb-32">
          <div className="space-y-6 max-w-2xl">
            <motion.p 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="text-secondary font-bold tracking-[0.5em] uppercase text-[10px]"
            >
              Resources
            </motion.p>
            <SplitText 
              text="Partner Toolkit." 
              className="font-heading text-6xl md:text-[100px] font-bold text-white leading-[0.8] tracking-tighter" 
            />
          </div>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            className="text-white/60 text-xl font-medium max-w-sm"
          >
            Access the essential documentation and brand assets required for seamless integration.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {docs.map((doc, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
              className="group relative cursor-pointer"
            >
               <div className="relative p-10 bg-white/5 border border-white/10 rounded-[40px] overflow-hidden transition-all duration-500 group-hover:bg-white group-hover:shadow-2xl">
                  {/* Content */}
                  <div className="relative z-10 space-y-8">
                     <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-white group-hover:bg-primary group-hover:text-white transition-all duration-500">
                        <doc.icon size={28} />
                     </div>
                     <div className="space-y-2">
                        <p className="text-[10px] font-black uppercase tracking-widest text-white/40 group-hover:text-primary/40 transition-colors">{doc.category}</p>
                        <h4 className="text-2xl font-bold text-white group-hover:text-foreground transition-colors leading-tight">{doc.title}</h4>
                     </div>
                     <div className="flex items-center justify-between pt-8 border-t border-white/10 group-hover:border-primary/10 transition-colors">
                        <span className="text-[10px] font-black text-secondary uppercase tracking-widest">{doc.size}</span>
                        <ChevronRight className="text-white/40 group-hover:text-primary transition-all group-hover:translate-x-1" size={20} />
                     </div>
                  </div>
               </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Background Decorative Text */}
      <div className="mt-32 pointer-events-none opacity-[0.03]">
         <h2 className="text-[20vw] font-black text-white leading-none whitespace-nowrap">DOCUMENTATION</h2>
      </div>
    </section>
  );
}

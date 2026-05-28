"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Send, User, Building, Mail, Phone, MessageSquare, Briefcase } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";

export function ApplicationForm() {
  return (
    <section className="py-48 bg-background relative overflow-hidden">
      {/* Background Decorative Element */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full translate-x-1/3 -translate-y-1/3" />
      
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-32 items-start">
          
          <div className="space-y-16">
            <div className="space-y-8">
               <div className="space-y-4">
                  <motion.p 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    className="text-primary font-bold tracking-[0.5em] uppercase text-[10px]"
                  >
                    Direct Application
                  </motion.p>
                  <SplitText 
                    text="The Initiation." 
                    className="font-heading text-6xl md:text-[100px] font-bold text-foreground leading-[0.8] tracking-tighter" 
                  />
               </div>
               <p className="text-2xl text-muted-foreground leading-relaxed font-medium">
                 Ready to redefine the dairy landscape? Provide your details below, 
                 and our partnership lead will reach out within 48 hours.
               </p>
            </div>

            <div className="space-y-8 border-l-2 border-primary/10 pl-12">
               <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Email Support</p>
                  <p className="text-2xl font-bold text-foreground">partners@healthylife.com</p>
               </div>
               <div className="space-y-2">
                  <p className="text-[10px] font-black uppercase tracking-[0.4em] text-primary">Direct Line</p>
                  <p className="text-2xl font-bold text-foreground">+1 (800) PURE-LIFE</p>
               </div>
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="p-16 bg-white border border-border rounded-[60px] shadow-2xl space-y-12"
          >
             <div className="grid md:grid-cols-2 gap-10">
                <FormInput icon={User} label="Full Name" placeholder="Aman Gupta" />
                <FormInput icon={Building} label="Company" placeholder="Elite Retailers LLC" />
                <FormInput icon={Mail} label="Email Address" placeholder="aman@example.com" />
                <FormInput icon={Phone} label="Phone Number" placeholder="+91 98765 43210" />
                <FormInput icon={Briefcase} label="Business Type" placeholder="Distribution / Retail" />
                <FormInput icon={MessageSquare} label="Territory" placeholder="North India" />
             </div>

             <div className="space-y-4">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 ml-4">Additional Context</label>
                <textarea 
                  placeholder="Tell us about your market reach..."
                  className="w-full h-48 px-8 py-6 bg-muted/30 border border-border rounded-[32px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-lg font-medium transition-all resize-none"
                />
             </div>

             <Magnetic>
               <Button size="lg" className="w-full h-24 rounded-[32px] bg-primary text-white font-bold text-2xl shadow-2xl hover:bg-primary/90 transition-all group">
                  Submit Application
                  <Send className="ml-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
               </Button>
             </Magnetic>
          </motion.div>

        </div>
      </div>
    </section>
  );
}

function FormInput({ icon: Icon, label, placeholder }: any) {
  return (
    <div className="space-y-4">
      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 ml-4">{label}</label>
      <div className="relative group">
        <Icon size={20} className="absolute left-8 top-1/2 -translate-y-1/2 text-muted-foreground group-focus-within:text-primary transition-colors" />
        <input 
          type="text" 
          placeholder={placeholder}
          className="w-full h-20 pl-20 pr-8 bg-muted/30 border border-border rounded-[32px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-lg font-medium transition-all"
        />
      </div>
    </div>
  );
}

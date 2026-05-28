"use client";

import { motion } from "motion/react";
import { Button } from "@/components/ui/button";
import { Send, User, Mail, MessageSquare, Phone, ChevronRight, CheckCircle2 } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";
import { useState } from "react";

export function InquiryForm() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  return (
    <section className="py-48 bg-background relative overflow-hidden">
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
                    Send a Message
                  </motion.p>
                  <SplitText 
                    text="Precision Inquiry." 
                    className="font-heading text-6xl md:text-[100px] font-bold text-foreground leading-[0.8] tracking-tighter" 
                  />
               </div>
               <p className="text-2xl text-muted-foreground leading-relaxed font-medium">
                 Your inquiries are channeled directly to the department experts, 
                 ensuring clarity and speed in every response.
               </p>
            </div>

            <div className="space-y-12">
               {[
                 { label: "Business Partnership", desc: "Scale with the industry leader." },
                 { label: "Product Feedback", desc: "Your experience drives our purity." },
                 { label: "Career Opportunities", desc: "Join the dairy revolution." }
               ].map((item, i) => (
                 <motion.div 
                   key={i}
                   initial={{ opacity: 0, x: -20 }}
                   whileInView={{ opacity: 1, x: 0 }}
                   transition={{ delay: 0.5 + (i * 0.1) }}
                   className="flex items-center gap-6 group cursor-pointer"
                 >
                    <div className="w-1.5 h-1.5 rounded-full bg-primary group-hover:scale-150 transition-transform" />
                    <div>
                       <p className="text-xl font-bold text-foreground">{item.label}</p>
                       <p className="text-sm text-muted-foreground">{item.desc}</p>
                    </div>
                    <ChevronRight className="ml-auto text-primary opacity-0 group-hover:opacity-100 group-hover:translate-x-2 transition-all" />
                 </motion.div>
               ))}
            </div>
          </div>

          <div className="relative">
            <motion.div
              layout
              className="p-16 bg-white border border-border rounded-[60px] shadow-2xl space-y-10"
            >
               {!isSubmitted ? (
                 <>
                   <div className="grid md:grid-cols-2 gap-8">
                      <FormInput icon={User} label="Full Name" placeholder="Aman Gupta" />
                      <FormInput icon={Mail} label="Email Address" placeholder="aman@example.com" />
                      <FormInput icon={Phone} label="Contact Number" placeholder="+91 98765 43210" />
                      <FormInput icon={MessageSquare} label="Subject" placeholder="General Inquiry" />
                   </div>

                   <div className="space-y-4">
                      <label className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60 ml-4">Detailed Message</label>
                      <textarea 
                        placeholder="How can we assist you today?"
                        className="w-full h-48 px-8 py-6 bg-muted/30 border border-border rounded-[32px] focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary text-lg font-medium transition-all resize-none"
                      />
                   </div>

                   <Magnetic>
                     <Button 
                       onClick={() => setIsSubmitted(true)}
                       size="lg" 
                       className="w-full h-24 rounded-[32px] bg-primary text-white font-bold text-2xl shadow-2xl hover:bg-primary/90 transition-all group"
                     >
                        Dispatch Message
                        <Send className="ml-4 group-hover:translate-x-2 group-hover:-translate-y-2 transition-transform" />
                     </Button>
                   </Magnetic>
                 </>
               ) : (
                 <motion.div 
                   initial={{ opacity: 0, scale: 0.9 }}
                   animate={{ opacity: 1, scale: 1 }}
                   className="py-20 text-center space-y-8"
                 >
                    <div className="w-24 h-24 bg-primary text-white rounded-full flex items-center justify-center mx-auto shadow-2xl">
                       <CheckCircle2 size={48} />
                    </div>
                    <div className="space-y-4">
                       <h3 className="text-4xl font-bold">Message Received.</h3>
                       <p className="text-xl text-muted-foreground">Our concierge team will respond within 2 hours.</p>
                    </div>
                    <Button variant="ghost" onClick={() => setIsSubmitted(false)} className="rounded-full">
                       Send another inquiry
                    </Button>
                 </motion.div>
               )}
            </motion.div>
          </div>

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

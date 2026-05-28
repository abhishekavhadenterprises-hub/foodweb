"use client";

import { motion, AnimatePresence } from "motion/react";
import { useState } from "react";
import { Plus, Minus, ArrowRight, HelpCircle } from "lucide-react";
import { SplitText } from "@/components/ui/motion/SplitText";
import Magnetic from "@/components/ui/motion/Magnetic";
import { Button } from "@/components/ui/button";

const faqs = [
  {
    question: "How do I subscribe to daily deliveries?",
    answer: "Our subscription process is handled through the mobile app. Simply download 'Healthy Life', verify your location, and select your preferred delivery slots. We offer flexible daily, alternate day, and weekly plans."
  },
  {
    question: "What is your quality assurance protocol?",
    answer: "Every batch of milk undergoes 24 rigorous laboratory tests, covering everything from fat content to bacterial count and zero adulteration. You can scan the QR code on your bottle to see the real-time test results."
  },
  {
    question: "Can I pause my subscription during travel?",
    answer: "Yes, our app allows you to pause or resume deliveries instantly. Changes made before 10 PM will be reflected in the next morning's delivery schedule."
  },
  {
    question: "Do you deliver in my specific area?",
    answer: "We currently operate in Gurgaon, South Delhi, and Noida. We are rapidly expanding our 'Elite Cold Chain' to other major metropolitan areas. Check our map for the latest coverage."
  }
];

export function FAQPreview() {
  const [activeIndex, setActiveIndex] = useState<number | null>(0);

  return (
    <section className="py-48 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid lg:grid-cols-2 gap-32 items-start">
          
          <div className="space-y-16 sticky top-48">
            <div className="space-y-8">
               <div className="space-y-4">
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    className="inline-flex items-center gap-3 px-4 py-1.5 bg-primary/5 rounded-full text-primary"
                  >
                    <HelpCircle size={16} />
                    <span className="text-[10px] font-black uppercase tracking-[0.5em]">Direct Intelligence</span>
                  </motion.div>
                  <SplitText 
                    text="Common Clarity." 
                    className="font-heading text-6xl md:text-[100px] font-bold text-foreground leading-[0.8] tracking-tighter" 
                  />
               </div>
               <p className="text-2xl text-muted-foreground leading-relaxed font-medium">
                  We believe in radical transparency. If your question isn't 
                  addressed here, our concierge is a click away.
               </p>
            </div>

            <Magnetic>
               <Button variant="outline" className="h-16 px-10 rounded-full border-border hover:bg-primary hover:text-white transition-all group">
                  View Full Knowledge Base
                  <ArrowRight className="ml-3 group-hover:translate-x-2 transition-transform" />
               </Button>
            </Magnetic>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.1 }}
                viewport={{ once: true }}
                className="relative"
              >
                <div 
                  onClick={() => setActiveIndex(activeIndex === i ? null : i)}
                  className={`relative p-10 rounded-[40px] border transition-all duration-500 cursor-pointer ${
                    activeIndex === i 
                      ? "bg-primary text-white border-primary shadow-2xl" 
                      : "bg-muted/30 border-border hover:border-primary/20 text-foreground"
                  }`}
                >
                   <div className="flex items-center justify-between gap-8">
                      <h3 className="text-2xl font-bold tracking-tight leading-tight">{faq.question}</h3>
                      <div className={`shrink-0 w-12 h-12 rounded-full flex items-center justify-center border ${
                        activeIndex === i ? "border-white/20 bg-white/10" : "border-border bg-white"
                      }`}>
                         {activeIndex === i ? <Minus size={20} /> : <Plus size={20} className="text-primary" />}
                      </div>
                   </div>

                   <AnimatePresence>
                     {activeIndex === i && (
                       <motion.div
                         initial={{ height: 0, opacity: 0 }}
                         animate={{ height: "auto", opacity: 1 }}
                         exit={{ height: 0, opacity: 0 }}
                         transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                         className="overflow-hidden"
                       >
                         <div className="pt-8 text-lg font-medium leading-relaxed opacity-80">
                           {faq.answer}
                         </div>
                       </motion.div>
                     )}
                   </AnimatePresence>
                </div>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import { Mail, Phone, MapPin, ArrowUpRight } from "lucide-react";
import { PerspectiveCard } from "@/components/ui/motion/PerspectiveCard";
import Magnetic from "@/components/ui/motion/Magnetic";

const InstagramIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const YoutubeIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.42a2.78 2.78 0 0 0-1.94 2C1 8.14 1 12 1 12s0 3.86.46 5.58a2.78 2.78 0 0 0 1.94 2c1.72.42 8.6.42 8.6.42s6.88 0 8.6-.42a2.78 2.78 0 0 0 1.94-2C23 15.86 23 12 23 12s0-3.86-.46-5.58z"/><polygon points="9.75 15.02 15.5 12 9.75 8.98 9.75 15.02"/></svg>
);

const FacebookIcon = ({ size = 24 }: { size?: number }) => (
  <svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const methods = [
  {
    icon: Mail,
    title: "Email Channels",
    val: "support@healthylife.com",
    label: "General Inquiries",
    desc: "Average response: 2 hours"
  },
  {
    icon: Phone,
    title: "Direct Line",
    val: "+1 (800) PURE-LIFE",
    label: "Customer Support",
    desc: "Mon-Sat, 8am - 8pm"
  },
  {
    icon: MapPin,
    title: "Global HQ",
    val: "Sector 45, Heritage Estate",
    label: "Corporate Office",
    desc: "Gurgaon, HR, India"
  }
];

export function ContactMethods() {
  return (
    <section className="py-48 bg-muted/20 relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {methods.map((method, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              viewport={{ once: true }}
            >
              <PerspectiveCard className="h-full">
                <div className="group relative p-12 bg-white border border-border rounded-[60px] h-full flex flex-col justify-between hover:shadow-2xl transition-all duration-500 overflow-hidden">
                   {/* Background Gradient */}
                   <div className="absolute inset-0 bg-linear-to-br from-primary/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                   
                   <div className="space-y-12 relative z-10">
                      <div className="flex items-center justify-between">
                         <Magnetic>
                            <div className="w-20 h-20 rounded-3xl bg-primary/5 flex items-center justify-center text-primary group-hover:bg-primary group-hover:text-white transition-all duration-500 shadow-sm">
                               <method.icon size={32} />
                            </div>
                         </Magnetic>
                         <ArrowUpRight className="text-muted-foreground group-hover:text-primary transition-colors" size={32} />
                      </div>
                      <div className="space-y-4">
                         <div className="space-y-1">
                            <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground/60">{method.label}</p>
                            <h3 className="text-3xl font-bold tracking-tight text-foreground">{method.title}</h3>
                         </div>
                         <p className="text-2xl font-bold text-primary break-words leading-tight">{method.val}</p>
                      </div>
                   </div>

                   <div className="mt-12 pt-12 border-t border-border relative z-10">
                      <p className="text-lg text-muted-foreground font-medium">{method.desc}</p>
                   </div>
                </div>
              </PerspectiveCard>
            </motion.div>
          ))}
        </div>

        {/* Social Bar */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          className="mt-24 flex flex-wrap items-center justify-center gap-12 py-12 border-y border-border"
        >
           {[
             { Icon: InstagramIcon, label: "Instagram" },
             { Icon: YoutubeIcon, label: "YouTube" },
             { Icon: FacebookIcon, label: "Facebook" }
           ].map((social, i) => (
             <Magnetic key={i}>
               <a href="#" className="flex items-center gap-3 text-muted-foreground hover:text-primary transition-colors group">
                  <social.Icon size={20} />
                  <span className="text-[11px] font-black uppercase tracking-[0.3em]">{social.label}</span>
               </a>
             </Magnetic>
           ))}
        </motion.div>
      </div>
    </section>
  );
}

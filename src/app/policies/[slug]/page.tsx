"use client";

import { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { 
  ChevronRight, 
  ChevronDown, 
  ArrowRight,
  Menu,
  X
} from "lucide-react";
import { policies } from "@/data/policies";
import { cn } from "@/lib/utils";

import { PolicyHeader } from "@/components/pages/policies/PolicyHeader";
import { PolicySidebar } from "@/components/pages/policies/PolicySidebar";
import { PolicySummary } from "@/components/pages/policies/PolicySummary";
import { PolicyTOC } from "@/components/pages/policies/PolicyTOC";
import { PolicyContent } from "@/components/pages/policies/PolicyContent";
import { PolicyFAQ } from "@/components/pages/policies/PolicyFAQ";
import { PolicyFooter } from "@/components/pages/policies/PolicyFooter";

export default function PolicyPage() {
  const params = useParams();
  const slug = params.slug;
  const policy = policies.find((p) => p.slug === slug);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  if (!policy) {
    return (
      <div className="pt-32 text-center space-y-4">
        <h1 className="text-4xl font-bold">Policy Not Found</h1>
        <Button asChild className="rounded-full">
          <Link href="/">Back to Home</Link>
        </Button>
      </div>
    );
  }

  return (
    <div className="pt-24 min-h-screen bg-background">
      <PolicyHeader title={policy.title} lastUpdated={policy.lastUpdated} />

      {/* Mobile Sidebar Toggle */}
      <div className="lg:hidden sticky top-[72px] z-40 bg-background/80 backdrop-blur-md border-b border-border px-6 py-4 flex justify-between items-center">
         <span className="text-sm font-bold text-foreground">Legal Menu</span>
         <Button variant="ghost" size="sm" onClick={() => setIsSidebarOpen(!isSidebarOpen)}>
           {isSidebarOpen ? <X size={20} /> : <Menu size={20} />}
         </Button>
      </div>

      <section className="py-16">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
            
            <PolicySidebar 
              policies={policies}
              currentSlug={slug as string}
              isSidebarOpen={isSidebarOpen}
              setIsSidebarOpen={setIsSidebarOpen}
            />

            <main className="lg:col-span-9 space-y-16">
              <PolicySummary summary={policy.summary} />
              <PolicyTOC sections={policy.sections} />
              <PolicyContent sections={policy.sections} />
              <PolicyFAQ faqs={policy.faqs || []} openFaq={openFaq} setOpenFaq={setOpenFaq} />
              <PolicyFooter />
            </main>

          </div>
        </div>
      </section>

      {/* Sticky Bottom Legal Help (Mobile Only) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 p-4 z-50 bg-gradient-to-t from-background to-transparent pointer-events-none">
         <div className="pointer-events-auto">
            <Button className="w-full h-14 rounded-2xl bg-foreground text-background font-bold flex items-center justify-between px-6 shadow-2xl" asChild>
               <Link href="mailto:legal@healthylife.com">
                 <span>Have a Legal Question?</span>
                 <ArrowRight size={18} />
               </Link>
            </Button>
         </div>
      </div>
    </div>
  );
}

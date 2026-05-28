import Link from "next/link";
import { FileText, Scale } from "lucide-react";
import { cn } from "@/lib/utils";

interface PolicySidebarProps {
  policies: any[];
  currentSlug: string;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (open: boolean) => void;
}

export function PolicySidebar({
  policies,
  currentSlug,
  isSidebarOpen,
  setIsSidebarOpen,
}: PolicySidebarProps) {
  return (
    <aside className={cn(
      "lg:col-span-3 lg:sticky lg:top-32 space-y-8",
      isSidebarOpen ? "fixed inset-0 top-[125px] z-50 bg-background p-6 block overflow-y-auto" : "hidden lg:block"
    )}>
      <div className="space-y-2">
        <p className="text-[10px] font-black uppercase tracking-widest text-muted-foreground mb-4 ml-2">All Policies</p>
        {policies.map((p) => (
          <Link 
            key={p.slug} 
            href={`/policies/${p.slug}`}
            onClick={() => setIsSidebarOpen(false)}
            className={cn(
              "flex items-center gap-3 p-4 rounded-2xl text-sm font-bold transition-all border border-transparent",
              p.slug === currentSlug 
                ? "bg-primary text-white shadow-xl shadow-primary/20 border-primary" 
                : "text-muted-foreground hover:bg-muted/50 hover:text-primary hover:border-border"
            )}
          >
            <FileText size={18} />
            {p.title}
          </Link>
        ))}
      </div>

      <div className="p-8 bg-primary/5 rounded-[40px] border border-primary/10 space-y-4">
        <div className="w-12 h-12 rounded-2xl bg-primary/10 text-primary flex items-center justify-center">
           <Scale size={24} />
        </div>
        <h4 className="font-heading text-lg font-bold text-foreground leading-tight">Need Legal Clarity?</h4>
        <p className="text-xs text-muted-foreground font-medium leading-relaxed">
          Our compliance team is here to help with any specific questions.
        </p>
        <p className="text-primary font-bold text-sm">
          legal@healthylife.com
        </p>
      </div>
    </aside>
  );
}

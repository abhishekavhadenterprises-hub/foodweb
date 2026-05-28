import Link from "next/link";
import { ChevronRight, Clock } from "lucide-react";

interface PolicyHeaderProps {
  title: string;
  lastUpdated: string;
}

export function PolicyHeader({ title, lastUpdated }: PolicyHeaderProps) {
  return (
    <section className="py-12 md:py-16 bg-muted/20 border-b border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.2em] text-muted-foreground">
              <Link href="/" className="hover:text-primary transition-colors">Home</Link>
              <ChevronRight size={10} />
              <span>Legal</span>
              <ChevronRight size={10} />
              <span className="text-primary">{title}</span>
            </div>
            <h1 className="font-heading text-4xl md:text-6xl font-bold text-foreground">{title}</h1>
          </div>
          <div className="flex items-center gap-3 bg-background px-6 py-3 rounded-full border border-border shadow-sm">
             <Clock size={16} className="text-primary" />
             <p className="text-xs font-bold text-muted-foreground">Last Updated: <span className="text-foreground">{lastUpdated}</span></p>
          </div>
        </div>
      </div>
    </section>
  );
}

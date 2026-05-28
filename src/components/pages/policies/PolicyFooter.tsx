import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Download, Mail } from "lucide-react";

export function PolicyFooter() {
  return (
    <div className="pt-12 border-t border-border flex flex-col sm:flex-row items-center justify-between gap-8">
      <div className="flex flex-wrap items-center gap-4">
        <Button className="rounded-full px-10 py-7 text-lg font-bold gap-2 shadow-2xl shadow-primary/20">
          <Download size={20} />
          Download as PDF
        </Button>
        <Button variant="outline" className="rounded-full px-10 py-7 text-lg font-bold border-primary text-primary" asChild>
           <Link href="/contact">Support Center</Link>
        </Button>
      </div>
      <div className="text-center sm:text-right space-y-1">
         <p className="text-xs font-black uppercase tracking-widest text-muted-foreground">Compliance Inquiries</p>
         <Link href="mailto:legal@healthylife.com" className="text-primary font-bold hover:underline flex items-center gap-2 justify-center sm:justify-end">
            <Mail size={16} />
            legal@healthylife.com
         </Link>
      </div>
    </div>
  );
}

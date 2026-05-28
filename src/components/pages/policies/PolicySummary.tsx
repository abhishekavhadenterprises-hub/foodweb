import { Shield, CheckCircle } from "lucide-react";

interface PolicySummaryProps {
  summary: string[];
}

export function PolicySummary({ summary }: PolicySummaryProps) {
  return (
    <div className="bg-muted/30 p-10 rounded-[50px] border border-border space-y-8 relative overflow-hidden">
      <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full blur-2xl" />
      <h3 className="font-heading text-2xl font-bold text-foreground flex items-center gap-3">
         <Shield className="text-primary" size={24} />
         The Bottom Line
      </h3>
      <ul className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {summary.map((item, i) => (
          <li key={i} className="flex items-start gap-4">
            <div className="w-6 h-6 rounded-full bg-primary text-white flex items-center justify-center shrink-0 mt-0.5">
              <CheckCircle size={14} />
            </div>
            <p className="text-muted-foreground font-medium text-sm leading-relaxed">{item}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}

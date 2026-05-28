import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface PolicyFAQProps {
  faqs: { question: string; answer: string }[];
  openFaq: number | null;
  setOpenFaq: (index: number | null) => void;
}

export function PolicyFAQ({ faqs, openFaq, setOpenFaq }: PolicyFAQProps) {
  if (!faqs || faqs.length === 0) return null;

  return (
    <div className="space-y-8 pt-8 border-t border-border">
      <h3 className="font-heading text-3xl font-bold text-foreground">Common Questions</h3>
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="border border-border rounded-3xl overflow-hidden">
            <button 
              onClick={() => setOpenFaq(openFaq === i ? null : i)}
              className="w-full px-8 py-6 flex items-center justify-between bg-muted/10 hover:bg-muted/30 transition-all text-left"
            >
              <span className="font-bold text-foreground">{faq.question}</span>
              <ChevronDown className={cn("text-primary transition-transform", openFaq === i && "rotate-180")} size={20} />
            </button>
            {openFaq === i && (
              <div className="px-8 py-6 bg-background text-muted-foreground font-medium leading-relaxed border-t border-border">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

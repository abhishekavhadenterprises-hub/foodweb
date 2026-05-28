import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Building2, Truck, CheckCircle } from "lucide-react";

export function B2BTeaser() {
  return (
    <section className="py-24 bg-background overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="bg-muted/50 rounded-[40px] overflow-hidden border border-border">
          <div className="grid grid-cols-1 lg:grid-cols-2">
            <div className="p-12 md:p-20 flex flex-col justify-center space-y-8">
              <div className="space-y-4">
                <h3 className="text-primary font-bold tracking-widest uppercase text-sm">
                  Bulk & Business
                </h3>
                <h2 className="font-heading text-4xl md:text-5xl font-bold text-foreground leading-tight">
                  Pure Dairy for Your <br />
                  Growing Business
                </h2>
                <p className="text-muted-foreground text-lg leading-relaxed max-w-lg">
                  Whether you run a high-end cafe, a premium restaurant, or a retail chain, 
                  our bulk supply solutions ensure your customers get nothing but the best.
                </p>
              </div>

              <div className="space-y-4">
                {[
                  { icon: Building2, text: "Specialized solutions for Hotels & Cafes" },
                  { icon: Truck, text: "Reliable, on-time bulk logistics" },
                  { icon: CheckCircle, text: "Customized fat content & packaging" },
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-4 text-foreground font-semibold">
                    <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                      <item.icon size={20} />
                    </div>
                    <span>{item.text}</span>
                  </div>
                ))}
              </div>

              <div className="pt-4">
                <Button size="lg" className="rounded-full px-10 py-7 text-lg font-bold" asChild>
                  <Link href="/partner">
                    Inquire for Bulk Supply
                  </Link>
                </Button>
              </div>
            </div>

            <div className="relative min-h-[400px] lg:min-h-full">
              <Image
                src="/dairy_product_categories_1778479753047.png"
                alt="Business Partnership"
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

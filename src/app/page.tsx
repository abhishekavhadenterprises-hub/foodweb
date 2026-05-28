import { Hero } from "@/components/pages/home/Hero";
import { TrustBar } from "@/components/pages/home/TrustBar";
import { Philosophy } from "@/components/pages/home/Philosophy";
import { CategoryGrid } from "@/components/pages/home/CategoryGrid";
import { Timeline } from "@/components/pages/home/Timeline";
import { FeaturedProducts } from "@/components/pages/home/FeaturedProducts";
import { SubscriptionValue } from "@/components/pages/home/SubscriptionValue";
import { B2BTeaser } from "@/components/pages/home/B2BTeaser";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <TrustBar />
      <Philosophy />
      <CategoryGrid />
      <Timeline />
      <FeaturedProducts />
      <SubscriptionValue />
      <B2BTeaser />
      {/* Other sections will be added here */}
    </div>
  );
}

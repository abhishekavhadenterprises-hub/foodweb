import { WhyUsHero } from "@/components/pages/why-us/WhyUsHero";
import { QuickHighlights } from "@/components/pages/why-us/QuickHighlights";
import { ComparisonTable } from "@/components/pages/why-us/ComparisonTable";
import { PurityPillars } from "@/components/pages/why-us/PurityPillars";
import { B2BStrength } from "@/components/pages/why-us/B2BStrength";
import { TrustStats } from "@/components/pages/why-us/TrustStats";
import { StartSubscriptionCTA } from "@/components/pages/why-us/StartSubscriptionCTA";

export default function WhyChooseUsPage() {
  return (
    <div className="min-h-screen bg-background">
      <WhyUsHero />
      <QuickHighlights />
      <ComparisonTable />
      <PurityPillars />
      <B2BStrength />
      <TrustStats />
      <StartSubscriptionCTA />
    </div>
  );
}


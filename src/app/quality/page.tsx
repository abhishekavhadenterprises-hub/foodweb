import { QualityHero } from "@/components/pages/quality/QualityHero";
import { FreshnessJourney } from "@/components/pages/quality/FreshnessJourney";
import { TestingStandards } from "@/components/pages/quality/TestingStandards";
import { CattleCare } from "@/components/pages/quality/CattleCare";
import { InfrastructureTech } from "@/components/pages/quality/InfrastructureTech";
import { TransparencyVisit } from "@/components/pages/quality/TransparencyVisit";
import { ShopProductsCTA } from "@/components/pages/quality/ShopProductsCTA";

export default function QualityPage() {
  return (
    <div className="min-h-screen bg-background">
      <QualityHero />
      <FreshnessJourney />
      <TestingStandards />
      <CattleCare />
      <InfrastructureTech />
      <TransparencyVisit />
      <ShopProductsCTA />
    </div>
  );
}


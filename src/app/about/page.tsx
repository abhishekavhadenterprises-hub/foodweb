import { AboutHero } from "@/components/pages/about/AboutHero";
import { MissionVision } from "@/components/pages/about/MissionVision";
import { Leadership } from "@/components/pages/about/Leadership";
import { FarmPhilosophy } from "@/components/pages/about/FarmPhilosophy";
import { PurityPillars } from "@/components/pages/about/PurityPillars";
import { CommunityImpact } from "@/components/pages/about/CommunityImpact";
import { GrowthTimeline } from "@/components/pages/about/GrowthTimeline";
import { ScienceFreshness } from "@/components/pages/about/ScienceFreshness";
import { VisitUs } from "@/components/pages/about/VisitUs";
import { JoinCTA } from "@/components/pages/about/JoinCTA";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <AboutHero />
      <MissionVision />
      <Leadership />
      <FarmPhilosophy />
      <PurityPillars />
      <CommunityImpact />
      <GrowthTimeline />
      <ScienceFreshness />
      <VisitUs />
      <JoinCTA />
    </div>
  );
}

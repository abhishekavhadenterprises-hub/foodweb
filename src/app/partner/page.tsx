import { PartnerHero } from "@/components/pages/partner/PartnerHero";
import { CollaborationModels } from "@/components/pages/partner/CollaborationModels";
import { OnboardingRoadmap } from "@/components/pages/partner/OnboardingRoadmap";
import { GeographicReach } from "@/components/pages/partner/GeographicReach";
import { PartnerBenefits } from "@/components/pages/partner/PartnerBenefits";
import { ApplicationForm } from "@/components/pages/partner/ApplicationForm";
import { SupportDocumentation } from "@/components/pages/partner/SupportDocumentation";

export default function PartnerPage() {
  return (
    <div className="min-h-screen bg-background">
      <PartnerHero />
      <CollaborationModels />
      <OnboardingRoadmap />
      <GeographicReach />
      <PartnerBenefits />
      <ApplicationForm />
      <SupportDocumentation />
    </div>
  );
}

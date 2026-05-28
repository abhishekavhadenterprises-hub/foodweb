"use client";

import { ContactHero } from "@/components/pages/contact/ContactHero";
import { ContactMethods } from "@/components/pages/contact/ContactMethods";
import { InquiryForm } from "@/components/pages/contact/InquiryForm";
import { LocationMap } from "@/components/pages/contact/LocationMap";
import { FAQPreview } from "@/components/pages/contact/FAQPreview";

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-background">
      <ContactHero />
      <ContactMethods />
      <InquiryForm />
      <LocationMap />
      <FAQPreview />
    </div>
  );
}

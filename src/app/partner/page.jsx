// "use client";
import HeroSection from "@/components/sections/HeroSection";
import WhyPartnerSection from "@/components/sections/WhyPartnerSection";
import PartnershipStepsSection from "@/components/sections/PartnershipStepsSection";
import Testimonies from "@/components/sections/Testimonies";
import PartnerWithUs from "@/components/sections/PartnerWithUs";

export const metadata = {
  title: "Partner With Us | LuxNest",
  description: "Our legacy of excellence in curated luxury travel since 2012.",
};


export default function PartnerPage() {
  return (
    <main>
      <HeroSection />
      <WhyPartnerSection />
      <PartnershipStepsSection />

      {/* Spacer between steps and testimonial */}
      <div className="py-12 bg-white" />

      <Testimonies />
      <PartnerWithUs />
    </main>
  );
}
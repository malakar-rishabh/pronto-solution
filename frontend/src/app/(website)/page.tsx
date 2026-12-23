import HeroSection from "@/components/website/sections/hero/HeroSection";

import ServicesSection from "@/components/website/sections/services/ServicesSection";

import SolutionsSection from "@/components/website/sections/solutions/SolutionsSection";

import StatsSection from "@/components/website/sections/statistics/StatsSection";

import CTASection from "@/components/website/sections/cta/CTASection";

export default function HomePage() {
  return (
    <>
      <HeroSection />

      <ServicesSection />

      <SolutionsSection />

      {/* <StatsSection /> */}

      <CTASection />
    </>
  );
}
import HeroSection from "@/components/website/sections/hero/HeroSection";
import ServicesSection from "@/components/website/sections/services/ServicesSection";
import SolutionsSection from "@/components/website/sections/solutions/SolutionsSection";
import StatsSection from "@/components/website/sections/statistics/StatsSection";
import CTASection from "@/components/website/sections/cta/CTASection";
import WhyChooseSection from "@/components/website/sections/why-choose/WhyChooseSection";
import SavingsCalculatorSection from "@/components/website/sections/savings-calculator/SavingsCalculatorSection";
import CompletedProjectsSection from "@/components/website/sections/completed-projects/CompletedProjectsSection";
import HowItWorksSection from "@/components/website/sections/how-it-works/HowItWorksSection";
import GlobalPresenceSection from "@/components/website/sections/global-presence/GlobalPresenceSection";
import ResearchSection from "@/components/website/sections/research/ResearchSection";
import ChatBot from "@/components/website/chatbot/ChatBot";

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <ServicesSection />
      <SolutionsSection />
      <WhyChooseSection />
      <GlobalPresenceSection />
      <SavingsCalculatorSection />
      <CompletedProjectsSection />
      <ResearchSection />
      <HowItWorksSection />
      <CTASection />
      <StatsSection />
      <ChatBot />
    </>
  );
}
import type { Metadata } from "next";

import AboutHero from
  "@/components/website/sections/about/AboutHero";

import WhoWeAre from
  "@/components/website/sections/about/WhoWeAre";

import MissionVision from
  "@/components/website/sections/about/MissionVision";

import AboutWhyChoose from
  "@/components/website/sections/about/AboutWhyChoose";

import AboutBanner from
  "@/components/website/sections/about/AboutBanner";

export const metadata: Metadata = {
  title: "About Us | Pronto Solutions",
  description:
    "Discover Pronto Solutions, our mission, vision and commitment to reliable battery, inverter, solar and sustainable energy solutions.",
};

export default function AboutPage() {
  return (
    <main>
      <AboutHero />

      <WhoWeAre />

      <MissionVision />

      <AboutWhyChoose />

      <AboutBanner />
    </main>
  );
}
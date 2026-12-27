import type { Metadata } from "next";

import ContactSection from
  "@/components/website/sections/contact/ContactSection";

export const metadata: Metadata = {
  title: "Contact Us | Pronto Solutions",
  description:
    "Get in touch with Pronto Solutions for solar energy, lithium batteries, inverters, power systems and expert energy solutions.",
};

export default function ContactPage() {
  return (
    <main>
      <ContactSection />
    </main>
  );
}
import type { ReactNode } from "react";

import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";

interface WebsiteLayoutProps {
  children: ReactNode;
}

export default function WebsiteLayout({
  children,
}: WebsiteLayoutProps) {
  return (
    <>
      <Header />

      {children}

      <Footer />
    </>
  );
}
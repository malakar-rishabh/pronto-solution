import type { ReactNode } from "react";

import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";

export default function WebsiteLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Header />

      <main>{children}</main>

      <Footer />
    </>
  );
}
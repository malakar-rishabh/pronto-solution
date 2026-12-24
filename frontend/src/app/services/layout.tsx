
import type { ReactNode } from "react";

import Header from "@/components/website/layout/Header";
import Footer from "@/components/website/layout/Footer";

export default function ServicesLayout({
  children,
}: {
  children: ReactNode;
}) {
  return (
    <>
      <Header />

      {children}

      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import { Inter } from "next/font/google";

import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Pronto Solutions | Powering the Future",
  description:
    "Discover reliable solar energy solutions, lithium batteries, solar inverters and intelligent power systems with Pronto Solutions.",
  keywords: [
    "Pronto Solutions",
    "Solar Energy",
    "Lithium Batteries",
    "Solar Inverters",
    "Solar Power Plants",
    "Renewable Energy",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}
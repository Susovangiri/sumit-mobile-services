import type { Metadata } from "next";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { LanguageProvider } from "@/context/LanguageContext";
import { BUSINESS_INFO } from "@/data/business";

export const metadata: Metadata = {
  title: "Sumit Mobile Service & Sales",
  description:
    "Sumit Mobile Private Limited (Sumit Mobile Sales & Service) in Shyambazar, Kolkata. Mobile screen & glass replacement, green/white line display repair, battery, charging port, water damage, motherboard & laptop hardware repair.",
  keywords: [
    "Sumit Mobile Private Limited",
    "Mobile Repair Shyambazar",
    "Laptop Repair Kolkata",
    "Green Line Display Repair Kolkata",
    "Motherboard Chip Level Repair",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=Space+Grotesk:wght@500;600;700&display=swap"
        />
        <link
          rel="preconnect"
          href="https://www.google.com"
          crossOrigin="anonymous"
        />
        <link rel="dns-prefetch" href="https://maps.google.com" />
        <link
          rel="preload"
          as="image"
          href="/images/hero/repair-hero.png"
        />
      </head>
      <body className="min-h-full flex flex-col bg-bg-primary text-text-primary">
        <LanguageProvider>
          <Navbar />
          <main className="flex-1 pt-16">{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}

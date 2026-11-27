import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";

export const metadata: Metadata = {
  title: "Destination Dupes | High-Demand Travel Alternatives & Price Audit",
  description: "Discover verified destination dupes for Amalfi Coast, Santorini, Swiss Alps, Bali, and Kyoto. Save up to 74% and escape tourist crowds with Google Trends' #1 travel trend.",
  keywords: ["destination dupes", "travel dupes", "cheap alternatives to amalfi coast", "santorini alternative", "budget luxury travel", "google trends travel"],
  openGraph: {
    title: "Destination Dupes | High-Demand Travel Alternatives",
    description: "Compare iconic hotspots with identical twin destinations for up to 74% less.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark scroll-smooth">
      <body className="antialiased min-h-screen flex flex-col bg-[#050c16] text-[#f3eee3] selection:bg-[#ee7a57] selection:text-white">
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

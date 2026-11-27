import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Destination Dupes — Curated Travel Alternatives & Price Intelligence",
  description: "Experience the world's most breathtaking travel alternatives. Compare iconic hotspots against verified twin destinations that deliver identical beauty for up to 74% less.",
  keywords: ["destination dupes", "travel dupes", "cheap alternatives to amalfi coast", "santorini alternative", "budget luxury travel", "google trends travel"],
  openGraph: {
    title: "Destination Dupes — Curated Travel Alternatives",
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
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-[#060b13] text-[#f7f4ee] selection:bg-[#e06341] selection:text-white font-sans">
        <CustomCursor />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

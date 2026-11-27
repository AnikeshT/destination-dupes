import type { Metadata } from "next";
import "./globals.css";
import { Providers } from "@/components/Providers";
import { CustomCursor } from "@/components/CustomCursor";

export const metadata: Metadata = {
  title: "Destination Dupes — The World Has A Cheaper Side",
  description: "An immersive, surreal discovery platform. Uncover breathtaking twin destinations that give you the exact same feeling without the exorbitant price tag.",
  keywords: ["destination dupes", "travel dupes", "cheap alternatives to santorini", "maldives dupe", "surreal travel", "budget luxury travel"],
  openGraph: {
    title: "Destination Dupes — The World Has A Cheaper Side",
    description: "Discover breathtaking twin destinations that give you the same feeling without the expensive price tag.",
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
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Space+Grotesk:wght@400;500;600;700&family=Syne:wght@400;600;700;800;900&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;0,700;1,400&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="antialiased min-h-screen flex flex-col bg-[#040711] text-[#fbf8f3] selection:bg-[#ff5733] selection:text-white font-sans overflow-x-hidden">
        <CustomCursor />
        <Providers>
          {children}
        </Providers>
      </body>
    </html>
  );
}

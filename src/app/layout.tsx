import type { Metadata } from "next";
import { Jost, Cormorant_Garamond } from "next/font/google";
import "./globals.css";

const jost = Jost({
  subsets: ["latin"],
  variable: "--font-jost",
  display: "swap",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  variable: "--font-cormorant",
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export const metadata: Metadata = {
  title:
    "24 Hour Emergency Plumber NYC | Brooklyn 24/7 Plumbing — (347) 462-0214",
  description:
    "24 Hour Emergency Plumber NYC serves Brooklyn around the clock — burst pipes, drain & sewer cleaning, water heaters and emergency repairs. Competitive rates, financing available. Call (347) 462-0214.",
  keywords: [
    "emergency plumber Brooklyn",
    "24 hour plumber NYC",
    "Brooklyn plumber",
    "burst pipe repair Brooklyn",
    "drain cleaning Brooklyn",
    "sewer repair NYC",
  ],
  openGraph: {
    title: "24 Hour Emergency Plumber NYC | Brooklyn 24/7 Plumbing",
    description:
      "Around-the-clock emergency plumbing in Brooklyn. Prompt, professional, competitive rates with financing available.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${jost.variable} ${cormorant.variable}`}>
      <body>{children}</body>
    </html>
  );
}

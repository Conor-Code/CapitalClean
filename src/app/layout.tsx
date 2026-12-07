import type { Metadata } from "next";
import { Archivo, Barlow } from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { HideOnResidential } from "@/components/HideOnResidential";

const archivo = Archivo({
  variable: "--font-archivo",
  subsets: ["latin"],
  weight: ["600", "700", "800", "900"],
});

const barlow = Barlow({
  variable: "--font-barlow",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const siteUrl = "https://www.capitalclean.ie";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  icons: {
    icon: "/images/CCFAV.png",
    apple: "/images/CCFAV.png",
  },
  title: {
    default: "CapitalClean — Commercial Warehouse Cleaning & Maintenance",
    template: "%s | CapitalClean",
  },
  description:
    "Scheduled, contract-based commercial warehouse cleaning and grounds maintenance. Floor cleaning, window cleaning, and grounds upkeep from a dependable two-person team.",
  keywords: [
    "commercial warehouse cleaning",
    "industrial cleaning",
    "floor cleaning",
    "window cleaning",
    "grounds maintenance",
    "contract cleaning",
  ],
  openGraph: {
    type: "website",
    siteName: "CapitalClean",
    title: "CapitalClean — Commercial Warehouse Cleaning & Maintenance",
    description:
      "Scheduled, contract-based commercial warehouse cleaning and grounds maintenance you can rely on.",
    url: siteUrl,
    locale: "en_IE",
  },
  twitter: {
    card: "summary_large_image",
    title: "CapitalClean — Commercial Warehouse Cleaning & Maintenance",
    description:
      "Scheduled, contract-based commercial warehouse cleaning and grounds maintenance you can rely on.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en-GB"
      className={`${archivo.variable} ${barlow.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-navy text-bone">
        <HideOnResidential>
          <Navbar />
        </HideOnResidential>
        <main className="flex-1">{children}</main>
        <HideOnResidential>
          <Footer />
        </HideOnResidential>
      </body>
    </html>
  );
}

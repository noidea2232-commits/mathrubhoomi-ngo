import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { siteConfig } from "@/lib/site-config";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${siteConfig.organization.shortName} | ${siteConfig.organization.tagline}`,
    template: `%s · ${siteConfig.organization.shortName}`,
  },
  description: siteConfig.hero.subheadline,
  keywords: [
    "Mathrubhoomi",
    "Bengaluru nonprofit",
    "Singasandra Boys Home",
    "Kudligi NGO",
    "child sponsorship India",
    "80G registered charity",
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${plusJakarta.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF9F6] text-zinc-900">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}

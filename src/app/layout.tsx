import type { Metadata } from "next";
import { Inter, Playfair_Display } from "next/font/google";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { MobileStickyBar } from "@/components/MobileStickyBar";
import { Providers } from "./providers";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600"],
  variable: "--font-inter",
  display: "swap",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const SITE_NAME = "Avi Sanan, REALTOR® — Sutton Group West Coast Realty";
const SITE_DESC =
  "Luxury real estate advisory across Vancouver, West Vancouver and the Lower Mainland. Strategic asset marketing engineered by Avi Sanan, BBA Commerce & Marketing.";

const JSONLD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "RealEstateAgent",
      name: "Avi Sanan, REALTOR® - Sutton Group - West Coast Realty",
      telephone: "778-387-7001",
      url: "/",
      sameAs: ["https://instagram.com/realestate.avi", "https://linkedin.com/in/asanan"],
      address: {
        "@type": "PostalAddress",
        streetAddress: "205 - 2607 East 49th Avenue",
        addressLocality: "Vancouver",
        addressRegion: "BC",
        postalCode: "V5S1J9",
        addressCountry: "CA",
      },
      areaServed: [
        "Vancouver",
        "West Vancouver",
        "Burnaby",
        "Coquitlam",
        "Richmond",
        "Surrey",
        "Langley",
      ],
      keywords:
        "Vancouver luxury REALTOR, West Vancouver luxury real estate, Lower Mainland asset marketing",
    },
    {
      "@type": "LocalBusiness",
      name: "Avi Sanan — Sutton Group West Coast Realty",
      telephone: "778-387-7001",
      address: {
        "@type": "PostalAddress",
        streetAddress: "205 - 2607 East 49th Avenue",
        addressLocality: "Vancouver",
        addressRegion: "BC",
        postalCode: "V5S1J9",
        addressCountry: "CA",
      },
    },
  ],
};

export const metadata: Metadata = {
  title: {
    default: SITE_NAME,
    template: `%s · ${SITE_NAME}`,
  },
  description: SITE_DESC,
  authors: [{ name: "Avi Sanan" }],
  openGraph: {
    title: SITE_NAME,
    description: SITE_DESC,
    type: "website",
  },
  twitter: {
    card: "summary",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${inter.variable} ${playfair.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(JSONLD) }}
        />
      </head>
      <body className="bg-[#060B13] text-[#FDFCFB]">
        <Providers>
          <Navbar />
          <main className="pt-20 pb-16 lg:pb-0 min-h-dvh bg-[#060B13]">{children}</main>
          <Footer />
          <MobileStickyBar />
        </Providers>
      </body>
    </html>
  );
}

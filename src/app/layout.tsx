import type { Metadata } from "next";
import { Playfair_Display, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import { siteConfig } from "@/lib/site-config";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const playfair = Playfair_Display({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  style: ["normal", "italic"],
  variable: "--font-playfair",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500"],
  variable: "--font-hanken",
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-jetbrains",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.primaryDomain),
  title: {
    default: `${siteConfig.businessName} | Fine Art Wedding Documentation`,
    template: `%s | ${siteConfig.businessName}`,
  },
  description:
    "Cinematic, editorial wedding photography for the unconventional, the understated, and the deeply connected. Fine art documentation, available worldwide.",
  keywords: [
    "wedding photography",
    "fine art wedding photographer",
    "editorial wedding photography",
    "documentary wedding photographer",
    "Elara Photo",
  ],
  authors: [{ name: siteConfig.legalName }],
  openGraph: {
    type: "website",
    title: `${siteConfig.businessName} | Fine Art Wedding Documentation`,
    description:
      "Cinematic, editorial wedding photography for the unconventional, the understated, and the deeply connected.",
    siteName: siteConfig.businessName,
    images: ["/images/home/hero-couple-coastal.jpg"],
  },
  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.businessName} | Fine Art Wedding Documentation`,
    description:
      "Cinematic, editorial wedding photography for the unconventional, the understated, and the deeply connected.",
    images: ["/images/home/hero-couple-coastal.jpg"],
  },
  alternates: { canonical: "/" },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.legalName,
  alternateName: siteConfig.businessName,
  description:
    "Fine art, editorial wedding photography. Cinematic documentation for the modern couple.",
  email: siteConfig.email,
  url: siteConfig.primaryDomain,
  areaServed: siteConfig.serviceArea,
  image: `${siteConfig.primaryDomain}/images/home/hero-couple-coastal.jpg`,
  founder: {
    "@type": "Person",
    name: siteConfig.photographer.name,
    jobTitle: siteConfig.photographer.role,
  },
  sameAs: [siteConfig.social.instagram, siteConfig.social.pinterest].filter(
    (u) => u && u !== "#"
  ),
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${hanken.variable} ${jetbrains.variable}`}
    >
      <body className="bg-surface text-on-surface antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}

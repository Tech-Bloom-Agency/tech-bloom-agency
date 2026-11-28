import Hero from "@/components/sections/home/Hero";
import HomeServices from "@/components/sections/home/HomeServices";
import PortfolioPreview from "@/components/sections/home/PortfolioPreview";
import Testimonials from "@/components/sections/home/Testimonials";
import ToolsSection from "@/components/sections/home/ToolsSection";
import B2BPreview from "@/components/sections/home/B2BPreview";
import PageWrapper from "@/components/layout/PageWrapper";
import { Reveal } from "@/components/ui/Reveal";
import type { Metadata } from "next";
import { organizationSchema } from "@/lib/schema";

export const metadata: Metadata = {
  title: "Tech Bloom Agency : sites web et marketing à Madagascar",
  description: "Agence digitale à Antananarivo, Madagascar. Création et refonte de sites web, SEO, community management, publicité et branding orientés conversion.",
  keywords: [
    "marketing digital Madagascar",
    "community manager Madagascar",
    "agence SEO Madagascar",
    "création site web Madagascar",
    "publicité Facebook Madagascar",
    "agence digitale Madagascar",
  ],
  openGraph: {
    title: "Tech Bloom Agency : marketing digital à Madagascar",
    description: "Création de sites web, SEO, community management, publicité et branding, depuis Antananarivo.",
    url: "/",
    siteName: "Tech Bloom Agency",
    images: [{ url: "/og/og-home.jpg", width: 1200, height: 630, alt: "Tech Bloom Agency" }],
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tech Bloom Agency : marketing digital à Madagascar",
    description: "SEO, social media, publicité et sites web orientés conversion à Madagascar.",
    images: ["/og/og-home.jpg"],
  },
  alternates: { canonical: "/" },
  robots: { index: true, follow: true },
};

export default function Page() {
  return (
    <PageWrapper>
      {/* JSON-LD Scripts */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
      />

      {/* Luxury Hero with 3D animations and parallax */}
      <Hero />

      {/* Services with luxury card effects */}
      <HomeServices />

      {/* Portfolio preview */}
      <Reveal><PortfolioPreview /></Reveal>

      {/* B2B Preview - Luxury version */}
      <B2BPreview />

      {/* Testimonials */}
      <Reveal><Testimonials /></Reveal>

      {/* Tools/Stack */}
      <Reveal><ToolsSection /></Reveal>
    </PageWrapper>
  );
}

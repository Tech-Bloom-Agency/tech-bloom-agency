import About from "@/components/sections/about/About";
import TeamSection from "@/components/sections/about/TeamSection";
import Testimonials from "@/components/sections/home/Testimonials";
import CTASection from "@/components/sections/shared/CTASection";
import PageWrapper from "@/components/layout/PageWrapper";
import PageHero from "@/components/ui/PageHero";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "À propos : notre agence à Madagascar",
    description:
        "Tech Bloom Agency, agence digitale basée à Antananarivo : qui nous sommes, comment nous travaillons, et les clients qui nous font confiance.",
    alternates: { canonical: "/a-propos" },
    openGraph: {
        type: "website",
        locale: "fr_FR",
        title: "À propos de Tech Bloom Agency",
        description:
            "Une agence digitale malgache qui sert les PME locales et les agences web francophones.",
        url: "/a-propos",
    },
};

export default function AboutPage() {
    return (
        <PageWrapper>
            {/* Luxury Hero */}
            <PageHero
                title="Notre agence, Tech Bloom."
                description="Tech Bloom Agency a plus d'un an. Nos activités, elles, entrent dans leur troisième année, à Madagascar. 13 projets livrés, et 7 clients qui travaillent encore avec nous."
            />
            <About />
            <TeamSection />
            <Testimonials />
            <CTASection />
        </PageWrapper>
    );
}

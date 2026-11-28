import B2BHero from "@/components/sections/b2b/B2BHero";
import B2BChallenges from "@/components/sections/b2b/B2BChallenges";
import B2BSolution from "@/components/sections/b2b/B2BSolution";
import B2BProcess from "@/components/sections/b2b/B2BProcess";
import B2BPricing from "@/components/sections/b2b/B2BPricing";
import B2BPortfolio from "@/components/sections/b2b/B2BPortfolio";
import B2BContactForm from "@/components/sections/b2b/B2BContactForm";
import B2BStack from "@/components/sections/b2b/B2BStack";
import PageWrapper from "@/components/layout/PageWrapper";
import type { Metadata } from "next";

/**
 * Cette page était marquée `"use client"` alors qu'elle ne fait que composer
 * des sections qui portent déjà leur propre directive. Elle ne pouvait donc
 * pas exporter de `metadata` : elle héritait du titre et du canonical de
 * l'accueil, et se déclarait ainsi hors index.
 */
export const metadata: Metadata = {
    title: "Sous-traitance web pour agences",
    description:
        "Agences web : déléguez votre développement à une équipe francophone à Madagascar. Sites, e-commerce, applications, refonte et maintenance, livrés sous votre marque.",
    keywords: [
        "sous-traitance développement web",
        "white label agence web",
        "développeur externalisé francophone",
        "prestataire technique agence web",
        "développement web Madagascar",
    ],
    alternates: { canonical: "/b2b" },
    openGraph: {
        type: "website",
        locale: "fr_FR",
        title: "Sous-traitance web pour agences : Tech Bloom Agency",
        description:
            "Vous déléguez le développement, nous livrons sous votre marque. En français, depuis Madagascar.",
        url: "/b2b",
    },
};

export default function B2BPage() {
    return (
        <PageWrapper>
            {/* Pas de <main> ici : le layout racine en fournit déjà un, et deux
                balises <main> imbriquées cassent la navigation au lecteur d'écran. */}
            <B2BHero />
            <B2BChallenges />
            <B2BSolution />
            <B2BStack />
            <B2BProcess />
            <B2BPricing />
            <B2BPortfolio />
            <B2BContactForm />
        </PageWrapper>
    );
}

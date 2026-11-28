import LegalMentions from "@/components/sections/legal/LegalMentions";
import PageWrapper from "@/components/layout/PageWrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mentions légales",
    description:
        "Mentions légales et politique de confidentialité de Tech Bloom Agency, agence digitale à Antananarivo, Madagascar.",
    alternates: { canonical: "/mentions-legales" },
    robots: { index: true, follow: false },
};

export default function LegalPage() {
    return (
        <PageWrapper>
            <LegalMentions />
        </PageWrapper>
    );
}

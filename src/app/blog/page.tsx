import Blog from "@/components/sections/blog/Blog";
import PageWrapper from "@/components/layout/PageWrapper";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Blog : conseils web, SEO et branding",
    description:
        "Nos articles sur la création de sites web, le référencement local à Madagascar, le branding et la présence en ligne des PME.",
    alternates: { canonical: "/blog" },
    openGraph: {
        type: "website",
        locale: "fr_FR",
        title: "Blog Tech Bloom Agency",
        description:
            "Création de sites web, SEO local à Madagascar, branding et présence en ligne.",
        url: "/blog",
    },
};

export default function BlogPage() {
    return (
        <PageWrapper>
            <Blog />
        </PageWrapper>
    );
}

import { SITE_CONFIG } from "@/lib/constants";

/**
 * Schema.org — fiche d'établissement unique, partagée par les pages qui en ont
 * besoin (accueil, contact). Elle vivait en double dans src/app/page.tsx ;
 * la dupliquer revenait à publier deux fiches divergentes au premier
 * changement de numéro.
 *
 * `ProfessionalService` est un sous-type de `LocalBusiness` : c'est lui qui
 * porte l'adresse et le téléphone pour le référencement local.
 */
export const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    "@id": `${SITE_CONFIG.url}/#organization`,
    "name": SITE_CONFIG.name,
    "alternateName": "TBA",
    "description": SITE_CONFIG.description,
    "url": SITE_CONFIG.url,
    "logo": `${SITE_CONFIG.url}/logo/TBA-logo-horizontal.png`,
    "image": `${SITE_CONFIG.url}/og/og-home.jpg`,
    "telephone": SITE_CONFIG.phoneE164,
    "email": SITE_CONFIG.email,
    "founder": {
        "@type": "Person",
        "name": SITE_CONFIG.founder,
        "jobTitle": "Fondateur et Directeur",
    },
    "address": {
        "@type": "PostalAddress",
        "addressLocality": SITE_CONFIG.city,
        "addressRegion": SITE_CONFIG.region,
        "addressCountry": "MG",
    },
    "contactPoint": [
        {
            "@type": "ContactPoint",
            "contactType": "customer service",
            "telephone": SITE_CONFIG.phoneE164,
            "email": SITE_CONFIG.email,
            "availableLanguage": ["fr"],
        },
    ],
    "areaServed": [
        "Antananarivo",
        "Madagascar",
        "France",
        "Belgique",
        "Suisse",
        "Afrique francophone",
    ],
    "sameAs": [
        SITE_CONFIG.social.facebook,
        SITE_CONFIG.social.instagram,
        SITE_CONFIG.social.linkedin,
    ],
};

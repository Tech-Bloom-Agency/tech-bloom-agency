/**
 * Configuration Sitemap & Robots.txt
 * 
 * Usage:
 *   1. Installer: npm install next-sitemap
 *   2. Ajouter au package.json: "postbuild": "next-sitemap"
 *   3. Build: npm run build
 */

/** @type {import('next-sitemap').IConfig} */
module.exports = {
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL || "https://techbloom.dev",
  generateRobotsTxt: true,
  changefreq: "weekly",
  priority: 0.7,
  sitemapSize: 5000,
  
  // Pages à exclure du sitemap
  exclude: [
    "/merci",
    "/mentions-legales",
    "/politique-confidentialite",
    "/admin/*",
    // Page d'atterrissage de campagne : atteignable par lien direct dans les
    // emails de prospection, mais hors sitemap et hors index (voir le
    // `robots: noindex` de sa metadata). Tech Bloom Agency est une agence
    // digitale généraliste ; un segment de prospection ne doit pas devenir
    // son positionnement aux yeux de Google.
    "/restaurants-hotels",
    // next-sitemap ramasse tout ce qu'il trouve dans la sortie du build : les
    // icônes et les fichiers robots/sitemap s'y retrouvaient comme des pages
    // à indexer. Ce ne sont pas des URL de contenu.
    "/icon.svg",
    "/apple-icon.png",
    "/favicon.ico",
    "/robots.txt",
    "/sitemap.xml",
    "/sitemap-*.xml",
    "/llms.txt",
  ],
  
  // Transformation des URLs
  transform: async (config, path) => {
    return {
      loc: path,
      changefreq: config.changefreq,
      priority: config.priority,
      lastmod: config.autoLastmod ? new Date().toISOString() : undefined,
    };
  },
  
  // Configuration robots.txt
  robotsTxtOptions: {
    policies: [
      {
        userAgent: "*",
        allow: "/",
        disallow: [
          "/api/",
          "/_next/",
          "/static/",
          "/merci",
          "/admin/",
        ],
      },
    ],
    // Pas d'additionalSitemaps ici : /sitemap.xml EST l'index généré, il se
    // référençait donc lui-même, ce qui crée une boucle pour les robots.
  },
};

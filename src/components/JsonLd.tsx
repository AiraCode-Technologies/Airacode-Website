import { socialLinks } from "@/data/socialLinks";
import { servicesData } from "@/data/servicesData";
import { products } from "@/data/products";

const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://airacode.online").replace(/\/$/, "");

export function serializeJsonLd(data: Record<string, unknown>) {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function PageJsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }}
    />
  );
}

export function BreadcrumbJsonLd({
  items,
}: {
  items: { name: string; path: string }[];
}) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.path === "/" ? SITE_URL : `${SITE_URL}${item.path}`,
    })),
  };

  return <PageJsonLd data={schema} />;
}

export default function JsonLd() {
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "AIRACODE",
        legalName: "AIRACODE Technologies",
        url: SITE_URL,
        logo: {
          "@type": "ImageObject",
          url: `${SITE_URL}/logo-icon.png`,
          width: 512,
          height: 512,
        },
        image: `${SITE_URL}/og-image.png`,
        description:
          "AIRACODE is an AI engineering studio of four specialists that builds AI-powered websites, apps, AI agents and automations, and upgrades old business systems without downtime.",
        email: "contact@airacode.online",
        areaServed: "Worldwide",
        knowsAbout: [
          "AI-Powered Websites",
          "AI Apps and SaaS Products",
          "AI Agents and Multi-Step Workflows",
          "Custom AI Models and Fine-Tuning",
          "Cloud Hosting and Multi-Cloud Infrastructure",
          "Data Engineering and Business Dashboards",
          "Business Workflow Automation (n8n, Make, Zapier)",
          "Legacy System Modernization",
        ],
        sameAs: socialLinks.map((link) => link.href),
        contactPoint: [
          {
            "@type": "ContactPoint",
            contactType: "customer service",
            email: "contact@airacode.online",
            availableLanguage: ["English"],
          },
        ],
      },
      {
        "@type": "ProfessionalService",
        "@id": `${SITE_URL}/#service`,
        name: "AIRACODE Software & AI Engineering Studio",
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
        priceRange: "$$",
        areaServed: "Worldwide",
        parentOrganization: {
          "@id": `${SITE_URL}/#organization`,
        },
        hasOfferCatalog: {
          "@type": "OfferCatalog",
          name: "AIRACODE Engineering Services & Products",
          itemListElement: [
            ...servicesData.map((service) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: service.title,
                description: service.description,
                url: `${SITE_URL}/services#${service.id}`,
                provider: {
                  "@id": `${SITE_URL}/#organization`,
                },
              },
            })),
            ...products.map((product) => ({
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
              itemOffered: {
                "@type": "SoftwareApplication",
                name: product.name,
                applicationCategory: "GameApplication",
                operatingSystem: "Web Browser",
                description: product.summary,
                url: `${SITE_URL}/products/${product.slug}`,
              },
            })),
          ],
        },
      },
      {
        "@type": "WebSite",
        "@id": `${SITE_URL}/#website`,
        url: SITE_URL,
        name: "AIRACODE",
        description:
          "AI products, websites, AI agents, and business automation built by a four-engineer studio.",
        inLanguage: "en-US",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return <PageJsonLd data={schema} />;
}

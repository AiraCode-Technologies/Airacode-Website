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
          "AIRACODE is a small software studio. It builds and runs its own products, starting with the Sawari driving simulator, and builds websites, web apps and AI features for businesses.",
        email: "contact@airacode.online",
        areaServed: "Worldwide",
        knowsAbout: [
          "Website development",
          "Web apps and MVPs",
          "AI features and automation",
          "3D and interactive web (Three.js)",
          "Driving simulation",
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
        name: "AIRACODE Software Studio",
        url: SITE_URL,
        image: `${SITE_URL}/og-image.png`,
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
          "AIRACODE, a small software studio: our own products, plus websites, web apps and AI features for businesses.",
        inLanguage: "en-US",
        publisher: {
          "@id": `${SITE_URL}/#organization`,
        },
      },
    ],
  };

  return <PageJsonLd data={schema} />;
}

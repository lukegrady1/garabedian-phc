import { siteConfig } from "@/lib/site-config";
import type { ServiceContent } from "@/lib/services-content";

/**
 * Schema.org JSON-LD builders. Every entity uses a stable `@id` so nodes on
 * different pages reference the same business instead of redefining it.
 */

const domain = siteConfig.primaryDomain.replace(/\/$/, "");

export const absoluteUrl = (path = "/") => `${domain}${path === "/" ? "" : path}`;

export const BUSINESS_ID = `${domain}/#business`;
export const WEBSITE_ID = `${domain}/#website`;

/** Serialize JSON-LD safely for a <script> tag (escapes `<` to block XSS). */
export function serializeJsonLd(data: unknown): string {
  return JSON.stringify(data).replace(/</g, "\\u003c");
}

export function businessSchema() {
  return {
    "@type": ["Plumber", "HVACBusiness"],
    "@id": BUSINESS_ID,
    name: siteConfig.businessName,
    alternateName: "Garabedian Plumbing & Heating Inc.",
    url: absoluteUrl(),
    logo: absoluteUrl("/images/shared/logo.webp"),
    image: [
      absoluteUrl("/images/fleet/garabedian-plumbing-heating-van-worcester-ma.webp"),
      absoluteUrl("/images/fleet/garabedian-plumbing-heating-van-central-ma.webp"),
    ],
    description: `Family-owned ${siteConfig.trade.toLowerCase()} contractor serving ${siteConfig.serviceArea} since ${siteConfig.founded}. Residential and commercial plumbing, gasfitting, heating, and air conditioning with 24/7 emergency service.`,
    telephone: `+1-${siteConfig.phone}`,
    email: siteConfig.email,
    foundingDate: siteConfig.founded,
    address: {
      "@type": "PostalAddress",
      streetAddress: siteConfig.address.street,
      addressLocality: siteConfig.address.city,
      addressRegion: siteConfig.address.state,
      postalCode: siteConfig.address.zip,
      addressCountry: "US",
    },
    geo: {
      "@type": "GeoCoordinates",
      latitude: 42.26216,
      longitude: -71.82142,
    },
    sameAs: [siteConfig.facebook, siteConfig.yelp, siteConfig.bbb],
    hasMap: "https://www.google.com/maps/place/?q=place_id:ChIJb-pZpo8G5IkR6-gkX-i8GUg",
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
        opens: "08:00",
        closes: "16:30",
      },
    ],
    areaServed: siteConfig.serviceAreaList.map((city) => ({
      "@type": "City",
      name: `${city}, MA`,
    })),
    knowsAbout: [
      "Plumbing",
      "Gasfitting",
      "Water heaters",
      "Boilers",
      "Furnaces",
      "Heat pumps",
      "Central air conditioning",
      "Ductless mini-splits",
      "Commercial plumbing",
    ],
    hasCredential: [
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "license",
        name: siteConfig.license,
      },
      {
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "certification",
        name: siteConfig.epa,
      },
    ],
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: siteConfig.stats.rating,
      reviewCount: siteConfig.stats.projects,
      bestRating: "5",
      worstRating: "1",
    },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Services",
      itemListElement: [
        ["Plumbing", "/services/plumbing"],
        ["Heating", "/services/heating"],
        ["Air Conditioning", "/services/air-conditioning"],
        ["Commercial Plumbing", "/services/commercial"],
        ["24/7 Emergency Service", "/emergency"],
      ].map(([name, path]) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name, url: absoluteUrl(path) },
      })),
    },
  };
}

export function websiteSchema() {
  return {
    "@type": "WebSite",
    "@id": WEBSITE_ID,
    url: absoluteUrl(),
    name: siteConfig.businessName,
    publisher: { "@id": BUSINESS_ID },
    inLanguage: "en-US",
  };
}

/** Site-wide graph rendered once in the root layout. */
export function siteGraph() {
  return {
    "@context": "https://schema.org",
    "@graph": [businessSchema(), websiteSchema()],
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function servicePageSchema(opts: {
  name: string;
  serviceType: string;
  path: string;
  description: string;
  image?: string;
  offerings?: { title: string; description: string }[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${absoluteUrl(opts.path)}#service`,
    name: opts.name,
    serviceType: opts.serviceType,
    url: absoluteUrl(opts.path),
    description: opts.description,
    ...(opts.image ? { image: absoluteUrl(opts.image) } : {}),
    provider: { "@id": BUSINESS_ID },
    areaServed: siteConfig.serviceAreaList.map((city) => ({
      "@type": "City",
      name: `${city}, MA`,
    })),
    ...(opts.offerings?.length
      ? {
          hasOfferCatalog: {
            "@type": "OfferCatalog",
            name: opts.name,
            itemListElement: opts.offerings.map((o) => ({
              "@type": "Offer",
              itemOffered: {
                "@type": "Service",
                name: o.title,
                description: o.description,
              },
            })),
          },
        }
      : {}),
  };
}

export function serviceDetailSchemas(service: ServiceContent) {
  const path = `/services/${service.slug}`;
  return [
    servicePageSchema({
      name: `${service.name} Services in Worcester, MA`,
      serviceType: service.name,
      path,
      description: service.metaDescription,
      image: service.heroImage,
      offerings: service.offerings,
    }),
    breadcrumbSchema([
      { name: "Services", path: "/services" },
      { name: service.name, path },
    ]),
  ];
}

export function faqSchema(faqs: readonly { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer },
    })),
  };
}

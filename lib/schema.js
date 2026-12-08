import { SITE, absoluteUrl } from "./site";

const ORG_ID = SITE.url + "/#organization";

export function organizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORG_ID,
    name: SITE.name,
    url: SITE.url + "/",
    logo: SITE.url + "/logo-512.png",
    email: SITE.email,
    description: SITE.tagline,
  };
}

export function websiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": SITE.url + "/#website",
    name: SITE.name,
    url: SITE.url + "/",
    inLanguage: "en-PK",
    publisher: { "@id": ORG_ID },
  };
}

export function breadcrumbSchema(trail) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: trail.map((t, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: t.label,
      item: absoluteUrl(t.href),
    })),
  };
}

export function faqSchema(faqs) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: stripMd(f.a) },
    })),
  };
}

export function howToSchema(howTo, path) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name: howTo.name,
    url: absoluteUrl(path),
    step: howTo.steps.map((s, i) => ({
      "@type": "HowToStep",
      position: i + 1,
      name: s.name,
      text: stripMd(s.text),
    })),
  };
}

export function articleSchema(page) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: page.h1,
    description: page.description,
    image: SITE.url + page.image.src,
    datePublished: page.published,
    dateModified: page.updated ?? page.published,
    author: { "@type": "Organization", name: SITE.author, url: SITE.url + "/about" },
    publisher: { "@id": ORG_ID },
    mainEntityOfPage: absoluteUrl(page.path),
  };
}

// Plain text from our mini-markdown (for schema fields).
export function stripMd(s) {
  return s.replace(/\*\*(.+?)\*\*/g, "$1").replace(/\[(.+?)\]\((.+?)\)/g, "$1");
}

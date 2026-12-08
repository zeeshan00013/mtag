import { SITE, absoluteUrl } from "./site";

// Builds Next.js Metadata for a page: title, description, canonical, OG, Twitter.
export function pageMetadata({ path, title, description, image, type = "website", publishedTime, modifiedTime }) {
  const url = absoluteUrl(path);
  const img = image?.src ?? "/images/e-challan-check-online-punjab-islamabad.webp";
  const images = [{ url: img, width: 1200, height: 630, alt: image?.alt ?? title }];
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE.name,
      locale: "en_PK",
      type,
      images,
      ...(type === "article" ? { publishedTime, modifiedTime } : {}),
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}

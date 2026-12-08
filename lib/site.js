// Central site settings. Edit values here; every page reads from this file.

export const SITE = {
  name: "MTag Bike Islamabad",
  shortName: "MTag Bike",
  url: "https://www.mtagbikeislamabad.pk",
  tagline: "Independent guide to e-challan check and M-Tag in Punjab & Islamabad",

  // TODO(owner): create this mailbox on your domain, or replace it with the one you use.
  email: "info@mtagbikeislamabad.pk",

  // TODO(owner): WhatsApp number in international format without "+" or spaces,
  // e.g. "923001234567". While empty, the floating WhatsApp button links to /contact.
  whatsapp: "",

  // Shown in the byline on every page. TODO(owner): add a real reviewer name
  // (e.g. "Reviewed by Ali Khan, road-safety writer") to strengthen E-E-A-T.
  author: "MTag Bike Islamabad Editorial Team",
  reviewer: "",

  // Default "Last updated" date for pages that don't set their own (YYYY-MM-DD).
  lastUpdated: "2026-12-08",

  googleSiteVerification: "atm9feOM2vW5lSxZ-xK7awwBRUk-BBgyfivHnmOEzlg",
};

export const DISCLAIMER =
  "This is not a government website. We do not store or show challan data. Use the official portal links.";

export function formatDate(iso) {
  return new Date(iso + "T00:00:00Z").toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function absoluteUrl(path = "/") {
  return path === "/" ? SITE.url + "/" : SITE.url + path;
}

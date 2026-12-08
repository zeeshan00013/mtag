import { SITE } from "@/lib/site";
import { ROUTES } from "@/lib/routes";
import { POSTS } from "@/content/blog";

const PRIORITY = { site: 0.4, challan: 0.9, city: 0.8, mtag: 0.7, blog: 0.6 };

export default function sitemap() {
  const lastModified = new Date(SITE.lastUpdated);
  const pages = Object.entries(ROUTES).map(([path, r]) => ({
    url: path === "/" ? `${SITE.url}/` : `${SITE.url}${path}`,
    lastModified,
    changeFrequency: r.group === "site" ? "yearly" : "monthly",
    priority: path === "/" ? 1 : path === "/e-challan-check" ? 1 : PRIORITY[r.group],
  }));
  const posts = POSTS.map((p) => ({
    url: `${SITE.url}${p.path}`,
    lastModified: new Date(p.updated ?? p.published),
    changeFrequency: "monthly",
    priority: 0.6,
  }));
  return [...pages, ...posts];
}

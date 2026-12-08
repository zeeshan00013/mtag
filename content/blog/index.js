import bike from "./how-to-check-bike-challan-online-punjab";
import mtag from "./how-to-get-m-tag-in-islamabad";
import pay from "./how-to-pay-e-challan-online";
import contest from "./how-to-contest-wrong-e-challan";
import picture from "./e-challan-check-with-picture-punjab";

// Newest first. Challan posts get the challan disclaimer automatically.
export const POSTS = [bike, pay, contest, picture, mtag].map((p) => ({
  ...p,
  challan: p.challan ?? p.slug.includes("challan"),
  breadcrumb: p.breadcrumb ?? p.h1,
}));

export function getPost(slug) {
  return POSTS.find((p) => p.slug === slug);
}

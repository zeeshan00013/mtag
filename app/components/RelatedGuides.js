import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { POSTS } from "@/content/blog";

function info(p) {
  if (ROUTES[p]) return ROUTES[p];
  const post = POSTS.find((x) => x.path === p);
  return post ? { label: post.h1, blurb: post.excerpt } : null;
}

export default function RelatedGuides({ paths, title = "Related guides" }) {
  const items = paths.filter((p) => info(p));
  if (!items.length) return null;
  return (
    <section aria-labelledby="related-guides" className="mt-12">
      <h2 id="related-guides">{title}</h2>
      <ul className="mt-4 grid gap-3 sm:grid-cols-2 !pl-0 !list-none">
        {items.map((p) => (
          <li key={p} className="!m-0">
            <Link
              href={p}
              className="block h-full rounded-xl border border-slate-200 bg-white p-4 hover:border-green-500 hover:shadow-sm transition"
            >
              <span className="block font-semibold text-green-800">{info(p).label} →</span>
              {info(p).blurb && (
                <span className="mt-1 block text-sm text-slate-600">{info(p).blurb}</span>
              )}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

import Link from "next/link";
import Image from "next/image";
import Breadcrumbs from "../components/Breadcrumbs";
import JsonLd from "../components/JsonLd";
import { POSTS } from "@/content/blog";
import { pageMetadata } from "@/lib/seo";
import { breadcrumbSchema } from "@/lib/schema";
import { breadcrumbTrail } from "@/lib/routes";
import { formatDate } from "@/lib/site";

const page = {
  path: "/blog",
  title: "E-Challan & M-Tag Blog: How-To Guides for Pakistan",
  description:
    "Short, practical how-to guides: check bike challan online, pay e-challan, contest a wrong challan, see the challan picture and get M-Tag in Islamabad.",
};

export const metadata = pageMetadata(page);

export default function BlogIndex() {
  const trail = breadcrumbTrail("/blog");
  return (
    <div className="mx-auto max-w-5xl">
      <JsonLd data={breadcrumbSchema(trail)} />
      <Breadcrumbs trail={trail} />
      <h1 className="text-[clamp(1.75rem,1.2rem+2.4vw,2.5rem)] font-extrabold text-green-950">
        E-Challan &amp; M-Tag How-To Blog
      </h1>
      <p className="mt-3 max-w-2xl text-lg text-slate-700">
        Quick, practical answers to the questions people ask most. For the complete step-by-step reference, start
        with the <Link href="/e-challan-check" className="font-semibold text-green-700 underline">online challan check</Link>{" "}
        guide or <Link href="/m-tag-registration" className="font-semibold text-green-700 underline">M-Tag registration</Link>.
      </p>
      <ul className="mt-8 grid gap-6 sm:grid-cols-2">
        {POSTS.map((p, i) => (
          <li key={p.slug}>
            <article className="h-full overflow-hidden rounded-2xl border border-slate-200 bg-white">
              <Link href={p.path} className="group block">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={1200}
                  height={630}
                  priority={i < 2}
                  sizes="(max-width: 640px) 100vw, 50vw"
                  className="h-auto w-full"
                />
                <div className="p-5">
                  <h2 className="text-xl font-bold text-slate-900 group-hover:text-green-800">{p.h1}</h2>
                  <p className="mt-2 text-slate-600">{p.excerpt}</p>
                  <p className="mt-3 text-sm text-slate-500">
                    <time dateTime={p.published}>{formatDate(p.published)}</time>
                  </p>
                </div>
              </Link>
            </article>
          </li>
        ))}
      </ul>
    </div>
  );
}

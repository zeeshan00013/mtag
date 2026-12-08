import Link from "next/link";

export const metadata = {
  title: "Page not found",
  robots: { index: false },
};

const LINKS = [
  ["/e-challan-check", "Check e-challan online"],
  ["/bike-challan-check", "Bike challan check"],
  ["/punjab-e-challan-check", "Punjab e-challan check"],
  ["/islamabad-e-challan-check", "Islamabad e-challan check"],
  ["/challan-fines-list", "Traffic fines list"],
  ["/m-tag-registration", "M-Tag registration guide"],
  ["/m-tag-centers", "M-Tag centers"],
  ["/blog", "Blog"],
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl py-10 text-center">
      <p className="text-sm font-bold uppercase tracking-wide text-green-700">Error 404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-green-950">This page doesn&apos;t exist</h1>
      <p className="mt-3 text-slate-600">
        The link may be old or mistyped. These guides are what most visitors are looking for:
      </p>
      <ul className="mt-8 grid gap-3 text-left sm:grid-cols-2">
        {LINKS.map(([href, label]) => (
          <li key={href}>
            <Link href={href} className="block rounded-xl border border-slate-200 bg-white p-4 font-semibold text-green-800 hover:border-green-500">
              {label} →
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

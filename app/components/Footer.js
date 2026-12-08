import Link from "next/link";
import Logo from "./Logo";
import Disclaimer from "./Disclaimer";
import { SITE } from "@/lib/site";
import { ROUTES } from "@/lib/routes";

const COLS = [
  {
    title: "E-Challan",
    links: ["/e-challan-check", "/bike-challan-check", "/car-challan-check", "/punjab-e-challan-check", "/islamabad-e-challan-check", "/ai-camera-challan", "/motorway-challan-check", "/challan-fines-list"],
  },
  {
    title: "By city",
    links: ["/e-challan-check/lahore", "/e-challan-check/rawalpindi", "/e-challan-check/faisalabad", "/e-challan-check/multan", "/e-challan-check/sialkot"],
  },
  {
    title: "M-Tag",
    links: ["/what-is-m-tag", "/m-tag-registration", "/mtag-requirements", "/m-tag-centers", "/m-tag-helpline", "/m-tag-recharge", "/deadline-enforcement", "/news-updates"],
  },
  {
    title: "Site",
    links: ["/blog", "/about", "/contact", "/privacy-policy", "/disclaimer", "/terms"],
  },
];

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <div className="grid gap-8 md:grid-cols-[1.3fr_repeat(4,1fr)]">
          <div>
            <Logo />
            <p className="mt-4 text-sm leading-6 text-slate-600">
              A free, independent guide that explains how to check and pay e-challans and how M-Tag
              registration works, in simple words. We link you to the official government portals.
            </p>
            <p className="mt-3 text-sm text-slate-600">
              Email:{" "}
              <a href={`mailto:${SITE.email}`} className="text-green-700 underline">
                {SITE.email}
              </a>
            </p>
          </div>
          {COLS.map((c) => (
            <nav key={c.title} aria-label={c.title}>
              <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">{c.title}</h2>
              <ul className="mt-3 space-y-2 text-sm">
                {c.links.map((l) => (
                  <li key={l}>
                    <Link href={l} className="text-slate-600 hover:text-green-700 hover:underline">
                      {ROUTES[l].label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>
        <div className="mt-8 rounded-xl bg-slate-50 p-4">
          <Disclaimer compact />
        </div>
        <p className="mt-6 text-center text-xs text-slate-500">
          © {new Date().getFullYear()} {SITE.name}. Independent information guide.
        </p>
      </div>
    </footer>
  );
}

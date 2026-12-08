/*
  Primary keyword: online e challan check
  Secondary: e challan check, challan check online, m tag registration, punjab challan check,
             islamabad e challan, e challan check 2026
*/
import Link from "next/link";
import Image from "next/image";
import { FaMotorcycle, FaCarSide, FaCamera, FaRoad, FaListUl, FaMapMarkerAlt } from "react-icons/fa";
import { IoReceiptOutline, IoPricetagOutline, IoCheckmarkCircle } from "react-icons/io5";
import VehicleNumberHelper from "./components/VehicleNumberHelper";
import Faq from "./components/Faq";
import JsonLd from "./components/JsonLd";
import Markdown from "./components/Markdown";
import { pageMetadata } from "@/lib/seo";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";
import { SITE, DISCLAIMER, formatDate } from "@/lib/site";
import { POSTS } from "@/content/blog";
import { CITIES } from "@/content/cities";

const page = {
  path: "/",
  title: "Online E-Challan Check & M-Tag Guide | Punjab, Islamabad",
  description:
    "Online e-challan check guide for Punjab and Islamabad by vehicle number, plus M-Tag registration help. Simple steps and official portal links.",
  image: { src: "/images/e-challan-check-online-punjab-islamabad.webp", alt: "Online e-challan check and M-Tag guide" },
};

export const metadata = pageMetadata(page);

const GUIDES = [
  { href: "/bike-challan-check", label: "Bike challan check", text: "Motorcycles, scooters & e-bikes", Icon: FaMotorcycle },
  { href: "/car-challan-check", label: "Car challan check", text: "Fines by engine size", Icon: FaCarSide },
  { href: "/ai-camera-challan", label: "AI camera challan", text: "See the photo, request review", Icon: FaCamera },
  { href: "/motorway-challan-check", label: "Motorway challan", text: "NHMP speeding & lane fines", Icon: FaRoad },
  { href: "/challan-fines-list", label: "Fines list 2026", text: "Amounts with sources", Icon: FaListUl },
  { href: "/punjab-e-challan-check", label: "Punjab e-challan", text: "PSCA, all districts", Icon: FaMapMarkerAlt },
];

const FAQS = [
  { q: "How do I do an online e-challan check?", a: "In Punjab, open the official PSCA portal (echallan.psca.gop.pk), enter your vehicle number and the owner's CNIC, and search. In Islamabad, use the Islamabad Traffic Police website with your vehicle number. Checking is free and takes about a minute." },
  { q: "Is this the official e-challan or M-Tag website?", a: "No. MTag Bike Islamabad is an independent guide. We don't issue challans or M-Tags and we never store challan data. We explain the steps in simple words and link you to the official government portals." },
  { q: "Is M-Tag still required for bikes in Islamabad?", a: "Yes. The motorcycle M-Tag deadline passed in early 2026 and enforcement is in effect. Bikes without an M-Tag are not permitted in Islamabad and may be taken into custody, so register at an M-Tag centre if you haven't yet." },
  { q: "Can I check challan without CNIC?", a: "The Punjab PSCA portal requires both the vehicle number and the registered owner's CNIC, to protect privacy. Islamabad's system has generally worked with the vehicle number. Never enter your CNIC on unofficial websites." },
  { q: "How can I pay my e-challan online?", a: "For Punjab, generate a PSID in the ePay Punjab app and pay it through a bank app, ATM, branch, JazzCash or Easypaisa. For Islamabad, use the challan ID with the payment options on the challan or the ITP website." },
  { q: "What if my e-challan is wrong?", a: "Open the challan photo on the official portal. If it shows a different vehicle or no violation, use PSCA's online review feature and upload proof such as your registration card. Don't pay while the review is pending." },
];

export default function Home() {
  return (
    <div className="-mt-2">
      <JsonLd data={[faqSchema(FAQS), breadcrumbSchema([{ href: "/", label: "Home" }])]} />

      {/* HERO */}
      <section className="rounded-3xl bg-gradient-to-br from-green-900 via-green-800 to-green-700 px-5 py-8 text-white sm:px-10 sm:py-12">
        <p className="text-sm font-semibold uppercase tracking-wider text-amber-300">
          Punjab &amp; Islamabad · Updated {formatDate(SITE.lastUpdated)}
        </p>
        <h1 className="mt-3 max-w-3xl text-[clamp(1.9rem,1.2rem+3vw,3rem)] font-extrabold leading-tight">
          Online E-Challan Check &amp; M-Tag Guide
        </h1>
        <p className="mt-4 max-w-2xl text-lg text-green-50">
          Do an <strong className="text-white">online e-challan check</strong> by vehicle number in a minute, using
          the official Punjab and Islamabad portals, and get your M-Tag sorted without confusion. Simple steps, in
          plain words.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <Link
            href="/e-challan-check"
            className="group flex flex-col rounded-2xl bg-white p-6 text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-green-800">
              <IoReceiptOutline size={28} aria-hidden="true" />
            </span>
            <span className="mt-4 text-2xl font-extrabold text-green-900">Check E-Challan</span>
            <span className="mt-1 text-slate-600">By vehicle number &amp; CNIC: bike, car, Punjab, Islamabad</span>
            <span className="mt-4 font-bold text-green-700 group-hover:underline">Start the check →</span>
          </Link>
          <Link
            href="/m-tag-registration"
            className="group flex flex-col rounded-2xl bg-white p-6 text-slate-900 shadow-lg transition hover:-translate-y-0.5 hover:shadow-xl"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-100 text-amber-800">
              <IoPricetagOutline size={28} aria-hidden="true" />
            </span>
            <span className="mt-4 text-2xl font-extrabold text-green-900">M-Tag Registration</span>
            <span className="mt-1 text-slate-600">Documents, centres &amp; steps. Enforcement is now in effect</span>
            <span className="mt-4 font-bold text-green-700 group-hover:underline">Get your M-Tag →</span>
          </Link>
        </div>
      </section>

      <p className="mt-4 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900">
        <strong>Important:</strong> {DISCLAIMER}
      </p>

      <div className="content mx-auto mt-10 max-w-3xl">
        <h2>Check your e-challan in one minute</h2>
        <Markdown
          source={`Type your number plate below. We format it, copy it, and open the **official** portal in a new tab, so you can paste it and search there. Nothing you type is saved. For the full walkthrough with pay and review steps, read the [online challan check guide](/e-challan-check).`}
        />
        <VehicleNumberHelper />
      </div>

      {/* GUIDES GRID */}
      <section aria-labelledby="guides" className="mt-12">
        <h2 id="guides" className="text-2xl font-extrabold text-green-900">
          Challan guides for your situation
        </h2>
        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {GUIDES.map(({ href, label, text, Icon }) => (
            <li key={href}>
              <Link
                href={href}
                className="flex h-full items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 transition hover:border-green-500 hover:shadow-sm"
              >
                <Icon className="mt-1 shrink-0 text-green-700" size={22} aria-hidden="true" />
                <span>
                  <span className="block font-bold text-slate-900">{label}</span>
                  <span className="block text-sm text-slate-600">{text}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>

        <h3 className="mt-8 font-bold text-slate-900">E-challan check by city</h3>
        <ul className="mt-3 flex flex-wrap gap-2">
          <li>
            <Link href="/islamabad-e-challan-check" className="inline-block rounded-full border border-green-300 bg-white px-4 py-2 font-semibold text-green-800 hover:bg-green-50">
              Islamabad
            </Link>
          </li>
          {CITIES.map((c) => (
            <li key={c.slug}>
              <Link href={c.path} className="inline-block rounded-full border border-green-300 bg-white px-4 py-2 font-semibold text-green-800 hover:bg-green-50">
                {c.breadcrumb}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <div className="content mx-auto mt-12 max-w-3xl">
        <h2>How online e-challan check works</h2>
        <Markdown
          source={`Traffic cameras in Punjab (run by the **Punjab Safe Cities Authority**, PSCA) and in Islamabad (Safe City and **Islamabad Traffic Police**) record violations like no helmet, red-signal jumping and wrong-way driving. The system reads your number plate and creates an **e-challan** for the registered owner, usually with a photo.

You can check it yourself, free, on the official portals:

| Where the challan is from | Check on | You need |
|---|---|---|
| Punjab (Lahore, Rawalpindi, Faisalabad etc.) | [PSCA e-challan portal](https://echallan.psca.gop.pk/) | Vehicle number + owner CNIC |
| Islamabad | [Islamabad Police](https://islamabadpolice.gov.pk/) | Vehicle number |
| Motorway | NHMP: see [motorway guide](/motorway-challan-check) | Challan slip |

Then you can **pay** with a PSID through ePay Punjab, a bank app, JazzCash or Easypaisa ([how to pay](/blog/how-to-pay-e-challan-online)), or **contest** a wrong challan using PSCA's online review ([how to contest](/blog/how-to-contest-wrong-e-challan)).`}
        />

        <h2>M-Tag in Islamabad: current status</h2>
        <Markdown
          source={`The motorcycle M-Tag deadline passed in early 2026 and **enforcement is in effect**. Bikes without an M-Tag aren't permitted in Islamabad and may be taken into custody. Bring your original CNIC, registration document and the vehicle to an M-Tag centre.

- [What is M-Tag?](/what-is-m-tag): how the RFID sticker works
- [M-Tag registration](/m-tag-registration): steps and fee information
- [M-Tag requirements](/mtag-requirements): document checklist
- [M-Tag centers](/m-tag-centers): map and locations
- [Enforcement status](/deadline-enforcement): what happens now`}
        />

        <h2>Why people use this guide</h2>
        <ul className="!list-none !pl-0">
          {[
            "Plain-English steps written for Pakistani drivers and riders",
            "Direct links to official .gop.pk and .gov.pk portals only",
            "Every fine and date linked to a source, and marked when unconfirmed",
            "We never ask for your CNIC and never store challan data",
          ].map((t) => (
            <li key={t} className="flex items-start gap-2">
              <IoCheckmarkCircle className="mt-1.5 shrink-0 text-green-600" aria-hidden="true" />
              <span>{t}</span>
            </li>
          ))}
        </ul>

        <Faq faqs={FAQS} />
      </div>

      {/* BLOG */}
      <section aria-labelledby="latest" className="mt-12">
        <div className="flex items-end justify-between gap-4">
          <h2 id="latest" className="text-2xl font-extrabold text-green-900">
            Latest how-to guides
          </h2>
          <Link href="/blog" className="font-semibold text-green-700 hover:underline">
            All articles →
          </Link>
        </div>
        <ul className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {POSTS.slice(0, 3).map((p) => (
            <li key={p.slug}>
              <Link href={p.path} className="group block h-full overflow-hidden rounded-2xl border border-slate-200 bg-white hover:shadow-md">
                <Image
                  src={p.image.src}
                  alt={p.image.alt}
                  width={1200}
                  height={630}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="h-auto w-full"
                />
                <span className="block p-4">
                  <span className="block font-bold text-slate-900 group-hover:text-green-800">{p.h1}</span>
                  <span className="mt-1 block text-sm text-slate-600">{p.excerpt}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

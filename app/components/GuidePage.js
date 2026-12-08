import Image from "next/image";
import Link from "next/link";
import Markdown, { slugify } from "./Markdown";
import Breadcrumbs from "./Breadcrumbs";
import Disclaimer from "./Disclaimer";
import Toc from "./Toc";
import Faq from "./Faq";
import RelatedGuides from "./RelatedGuides";
import JsonLd from "./JsonLd";
import Steps from "./Steps";
import OfficialButtons from "./OfficialButtons";
import VehicleNumberHelper from "./VehicleNumberHelper";
import MapEmbed from "./MapEmbed";
import CentersTable from "./CentersTable";
import HelplineBox from "./HelplineBox";
import { SITE, formatDate } from "@/lib/site";
import { breadcrumbTrail } from "@/lib/routes";
import { breadcrumbSchema, faqSchema, howToSchema, articleSchema } from "@/lib/schema";

/*
  Renders any content page from a plain object (see /content). Gives every page:
  breadcrumbs, one H1, byline + "Last updated", disclaimer (challan pages),
  hero image, table of contents, sections, FAQ accordion, official sources,
  related guides, and JSON-LD (BreadcrumbList, FAQPage, HowTo, Article).
*/
export default function GuidePage({ page, extraComponents = {}, children }) {
  const trail = breadcrumbTrail(page.path, page.breadcrumb);
  const sections = page.sections ?? [];
  const toc = [
    ...sections.map((s) => ({ id: s.id ?? slugify(s.title), title: s.title })),
    ...(page.faqs?.length ? [{ id: "faq", title: "FAQs" }] : []),
  ];

  const components = {
    steps: page.howTo ? <Steps howTo={page.howTo} /> : null,
    portalButtons: page.portals ? (
      <OfficialButtons keys={page.portals} heading="Official portals (opens in a new tab)" />
    ) : null,
    vehicleHelper: <VehicleNumberHelper defaultRegion={page.helperRegion ?? "punjab"} />,
    map: page.map ? <MapEmbed {...page.map} /> : null,
    centers: <CentersTable />,
    helpline: <HelplineBox />,
    ...extraComponents,
  };

  const schema = [breadcrumbSchema(trail)];
  if (page.faqs?.length) schema.push(faqSchema(page.faqs));
  if (page.howTo) schema.push(howToSchema(page.howTo, page.path));
  if (page.published) schema.push(articleSchema(page));

  const updated = page.updated ?? SITE.lastUpdated;

  return (
    <article className="content mx-auto max-w-3xl">
      <JsonLd data={schema} />
      <Breadcrumbs trail={trail} />

      <h1>{page.h1}</h1>
      <p className="byline">
        By <Link href="/about">{SITE.author}</Link>
        {SITE.reviewer && <> · Reviewed by {SITE.reviewer}</>}
        {page.published && <> · Published {formatDate(page.published)}</>} ·{" "}
        <span>
          Last updated <time dateTime={updated}>{formatDate(updated)}</time>
        </span>
      </p>

      {page.challan && <Disclaimer />}

      <div className="lead">
        <Markdown source={page.intro} components={components} />
      </div>

      {page.image && (
        <figure className="my-6">
          <Image
            src={page.image.src}
            alt={page.image.alt}
            width={1200}
            height={630}
            priority
            sizes="(max-width: 768px) 100vw, 768px"
            className="w-full h-auto rounded-2xl border border-green-100"
          />
        </figure>
      )}

      {toc.length > 2 && <Toc items={toc} />}

      {sections.map((s) => (
        <section key={s.title} id={s.id ?? slugify(s.title)} className="scroll-mt-24">
          <h2>{s.title}</h2>
          <Markdown source={s.body} components={components} />
        </section>
      ))}

      {children}

      <Faq faqs={page.faqs} />

      {page.sources?.length > 0 && (
        <section aria-labelledby="sources" className="mt-10">
          <h2 id="sources">Official sources</h2>
          <ul>
            {page.sources.map((s) => (
              <li key={s.href}>
                <a href={s.href} target="_blank" rel="noopener noreferrer" className="link">
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </section>
      )}

      {page.challan && <Disclaimer />}

      {page.related && <RelatedGuides paths={page.related} />}
    </article>
  );
}

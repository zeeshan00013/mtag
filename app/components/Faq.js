import { Inline } from "./Markdown";

// Collapsible FAQ (native <details>, no JavaScript needed).
export default function Faq({ faqs, id = "faq", title = "Frequently asked questions" }) {
  if (!faqs?.length) return null;
  return (
    <section id={id} className="scroll-mt-24">
      <h2>{title}</h2>
      <div className="space-y-3 mt-4">
        {faqs.map((f, i) => (
          <details key={i} className="faq group rounded-xl border border-slate-200 bg-white">
            <summary className="flex cursor-pointer list-none items-start justify-between gap-3 px-4 py-3 font-semibold text-slate-900">
              <h3 className="!m-0 !text-base !font-semibold">{f.q}</h3>
              <span aria-hidden="true" className="mt-0.5 text-green-700 transition group-open:rotate-45 text-xl leading-none">
                +
              </span>
            </summary>
            <div className="px-4 pb-4 text-slate-700 leading-7">
              <Inline text={f.a} />
            </div>
          </details>
        ))}
      </div>
    </section>
  );
}

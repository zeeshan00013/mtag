import { OFFICIAL_LINKS } from "@/lib/officialLinks";

// Big buttons to official government portals. Unverified links (href: null)
// render as disabled so we never send users to a guessed URL.
export default function OfficialButtons({ keys, heading }) {
  return (
    <div className="my-6 rounded-2xl border border-green-200 bg-white p-4 sm:p-5 shadow-sm">
      {heading && <p className="!mt-0 font-semibold text-slate-900">{heading}</p>}
      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        {keys.map((k) => {
          const l = OFFICIAL_LINKS[k];
          if (!l) return null;
          return l.href ? (
            <a
              key={k}
              href={l.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-14 flex-col justify-center rounded-xl bg-green-700 px-4 py-3 text-white no-underline hover:bg-green-800 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-green-700"
            >
              <span className="font-bold">{l.label} ↗</span>
              <span className="text-xs text-green-100">{l.note}</span>
            </a>
          ) : (
            <span
              key={k}
              aria-disabled="true"
              className="flex min-h-14 flex-col justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50 px-4 py-3 text-slate-500"
            >
              <span className="font-semibold">{l.label}</span>
              <span className="text-xs">{l.note}</span>
            </span>
          );
        })}
      </div>
      <p className="!mb-0 mt-3 text-xs text-slate-500">
        Opens the government site in a new tab. Always check the address bar ends in
        <strong> .gop.pk</strong> or <strong>.gov.pk</strong> before entering your CNIC.
      </p>
    </div>
  );
}

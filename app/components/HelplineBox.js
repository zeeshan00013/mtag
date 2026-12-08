import { HELPLINES } from "@/lib/officialLinks";

export default function HelplineBox() {
  const rows = [HELPLINES.mtag, HELPLINES.mtagWhatsapp, HELPLINES.emergency];
  return (
    <div className="my-6 grid gap-3 sm:grid-cols-3">
      {rows.map((h) => (
        <div key={h.label} className="rounded-xl border border-slate-200 bg-white p-4">
          <p className="!m-0 text-sm text-slate-500">{h.label}</p>
          {h.number ? (
            <a href={`tel:${h.number}`} className="mt-1 block text-2xl font-extrabold text-green-800">
              {h.number}
            </a>
          ) : (
            <p className="!m-0 mt-1 font-semibold text-slate-600">Being verified</p>
          )}
        </div>
      ))}
    </div>
  );
}

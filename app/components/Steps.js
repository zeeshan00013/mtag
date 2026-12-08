import { Inline } from "./Markdown";
import Screenshot from "./Screenshot";

export default function Steps({ howTo }) {
  return (
    <ol className="steps !pl-0 !list-none space-y-4 my-6">
      {howTo.steps.map((s, i) => (
        <li key={i} className="!m-0 flex gap-4 rounded-xl border border-slate-200 bg-white p-4">
          <span
            aria-hidden="true"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-700 font-bold text-white"
          >
            {i + 1}
          </span>
          <div className="min-w-0">
            <p className="!m-0 font-semibold text-slate-900">{s.name}</p>
            <p className="!mb-0 !mt-1 text-slate-700">
              <Inline text={s.text} />
            </p>
            {s.screenshot && <Screenshot {...s.screenshot} />}
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function Toc({ items }) {
  if (!items?.length) return null;
  return (
    <details className="toc my-6 rounded-xl border border-green-200 bg-green-50/60 open:pb-3" open>
      <summary className="cursor-pointer select-none px-4 py-3 font-semibold text-green-900">
        On this page
      </summary>
      <ol className="list-decimal pl-10 pr-4 space-y-1.5 text-[15px]">
        {items.map((it) => (
          <li key={it.id}>
            <a href={`#${it.id}`} className="text-green-800 hover:underline">
              {it.title}
            </a>
          </li>
        ))}
      </ol>
    </details>
  );
}

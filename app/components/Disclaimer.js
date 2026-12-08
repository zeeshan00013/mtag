import Link from "next/link";
import { DISCLAIMER } from "@/lib/site";

export default function Disclaimer({ compact = false }) {
  if (compact) {
    return (
      <p className="text-xs text-slate-600">
        {DISCLAIMER}{" "}
        <Link href="/disclaimer" className="underline">
          Read disclaimer
        </Link>
      </p>
    );
  }
  return (
    <aside
      role="note"
      className="my-6 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm text-amber-900"
    >
      <strong>Important:</strong> {DISCLAIMER}
    </aside>
  );
}

// Inline SVG wordmark: no network request, no layout shift.
export default function Logo({ className = "" }) {
  return (
    <span className={`flex items-center gap-2 ${className}`}>
      <svg width="36" height="36" viewBox="0 0 36 36" aria-hidden="true" className="shrink-0">
        <rect width="36" height="36" rx="9" fill="#15803d" />
        <rect x="6" y="11" width="24" height="14" rx="3" fill="#fff" />
        <path d="M11.5 18.2l3.2 3.1 7-7" fill="none" stroke="#15803d" strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      <span className="leading-tight">
        <span className="block text-[17px] font-extrabold tracking-tight text-green-900">
          MTag Bike <span className="text-green-600">Islamabad</span>
        </span>
        <span className="block text-[11px] font-medium text-slate-500">E-Challan &amp; M-Tag Guide</span>
      </span>
    </span>
  );
}

// Lazy-loaded Google Maps search embed (no API key). Fixed aspect ratio = no layout shift.
export default function MapEmbed({ query, title }) {
  const src = `https://www.google.com/maps?q=${encodeURIComponent(query)}&output=embed`;
  return (
    <div className="my-6 overflow-hidden rounded-xl border border-slate-200 aspect-[4/3] sm:aspect-video bg-slate-100">
      <iframe
        title={title}
        src={src}
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
        className="h-full w-full border-0"
        allowFullScreen
      />
    </div>
  );
}

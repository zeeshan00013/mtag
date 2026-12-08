import fs from "node:fs";
import path from "node:path";
import Image from "next/image";

// Shows a real screenshot if the file exists in /public. Otherwise shows a
// dashed placeholder in development only, and nothing in production.
export default function Screenshot({ src, alt }) {
  const exists = fs.existsSync(path.join(process.cwd(), "public", src));
  if (exists) {
    return (
      <Image
        src={src}
        alt={alt}
        width={900}
        height={560}
        sizes="(max-width: 768px) 90vw, 600px"
        className="mt-3 w-full h-auto rounded-lg border border-slate-200"
      />
    );
  }
  if (process.env.NODE_ENV === "production") return null;
  return (
    <div className="mt-3 rounded-lg border-2 border-dashed border-amber-400 bg-amber-50 p-3 text-xs text-amber-900">
      TODO screenshot: save <code>public{src}</code> ({alt})
    </div>
  );
}

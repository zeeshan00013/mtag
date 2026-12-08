"use client";

import { useId, useState } from "react";
import { OFFICIAL_LINKS } from "@/lib/officialLinks";

// Formats a Pakistani registration number and sends the user to the official
// portal. It does NOT look anything up and never shows challan data.
// Nothing typed here is stored or sent anywhere.

const PORTALS = {
  punjab: OFFICIAL_LINKS.pscaEchallan,
  islamabad: OFFICIAL_LINKS.islamabadEchallan.href
    ? OFFICIAL_LINKS.islamabadEchallan
    : OFFICIAL_LINKS.islamabadPolice,
};

// e.g. "lea 1234" -> "LEA-1234", "les22 5678" -> "LES-22-5678", "ict ab 123" -> "ICT-AB-123"
export function formatPlate(raw) {
  const clean = raw.toUpperCase().replace(/[^A-Z0-9]/g, "");
  const m = clean.match(/^([A-Z]{1,5})(\d{2})?(\d{1,4})$/);
  if (!m) return null;
  const [, letters, year, num] = m;
  // "ICTAB123": split a leading ICT so Islamabad plates read naturally
  const lettersFmt =
    letters.startsWith("ICT") && letters.length > 3 ? `ICT-${letters.slice(3)}` : letters;
  return [lettersFmt, year, num].filter(Boolean).join("-");
}

export default function VehicleNumberHelper({ defaultRegion = "punjab" }) {
  const id = useId();
  const [value, setValue] = useState("");
  const [region, setRegion] = useState(defaultRegion);
  const [result, setResult] = useState(null);
  const [error, setError] = useState("");

  function onSubmit(e) {
    e.preventDefault();
    const formatted = formatPlate(value);
    if (!formatted) {
      setResult(null);
      setError("That doesn't look like a Pakistani number plate. Try a format like LEA-1234 or ICT-AB-123.");
      return;
    }
    setError("");
    setResult(formatted);
    navigator.clipboard?.writeText(formatted).catch(() => {});
    window.open(PORTALS[region].href, "_blank", "noopener,noreferrer");
  }

  return (
    <form
      onSubmit={onSubmit}
      className="my-6 rounded-2xl bg-green-800 p-5 text-white shadow-md"
      aria-describedby={`${id}-help`}
    >
      <p className="!m-0 text-lg font-bold">Quick helper: format your number and open the official portal</p>
      <p id={`${id}-help`} className="!mb-0 !mt-1 text-sm text-green-100">
        We fix the format, copy it for you, and open the government site in a new tab. Paste it there.
        We don&apos;t check challans or save anything you type.
      </p>

      <div className="mt-4 grid gap-3 sm:grid-cols-[1fr_auto]">
        <div>
          <label htmlFor={`${id}-plate`} className="block text-sm font-semibold">
            Vehicle registration number
          </label>
          <input
            id={`${id}-plate`}
            value={value}
            onChange={(e) => setValue(e.target.value)}
            placeholder="e.g. LEA-1234"
            autoComplete="off"
            autoCapitalize="characters"
            inputMode="text"
            className="mt-1 w-full rounded-lg border-0 bg-white px-4 py-3 text-lg tracking-wider text-slate-900 uppercase placeholder:normal-case placeholder:tracking-normal placeholder:text-slate-400 focus:outline-3 focus:outline-amber-300"
          />
        </div>
        <fieldset className="sm:self-end">
          <legend className="text-sm font-semibold">Registered in</legend>
          <div className="mt-1 flex gap-2">
            {[
              ["punjab", "Punjab"],
              ["islamabad", "Islamabad"],
            ].map(([v, l]) => (
              <label
                key={v}
                className={`cursor-pointer rounded-lg px-4 py-3 font-semibold ${
                  region === v ? "bg-amber-300 text-green-950" : "bg-green-700 text-white"
                }`}
              >
                <input
                  type="radio"
                  name={`${id}-region`}
                  value={v}
                  checked={region === v}
                  onChange={() => setRegion(v)}
                  className="sr-only"
                />
                {l}
              </label>
            ))}
          </div>
        </fieldset>
      </div>

      <button
        type="submit"
        className="mt-4 w-full rounded-xl bg-amber-300 px-6 py-3 text-lg font-bold text-green-950 hover:bg-amber-200 sm:w-auto"
      >
        Format &amp; open official portal ↗
      </button>

      <div aria-live="polite" className="mt-3 text-sm">
        {error && <p className="!m-0 font-semibold text-amber-200">{error}</p>}
        {result && (
          <p className="!m-0">
            Copied <strong className="rounded bg-white px-2 py-0.5 text-green-900">{result}</strong>. Paste it on{" "}
            {PORTALS[region].label}
            {region === "punjab" ? " with your CNIC" : ""}. If no tab opened, allow pop-ups or{" "}
            <a href={PORTALS[region].href} target="_blank" rel="noopener noreferrer" className="underline">
              open it here
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}

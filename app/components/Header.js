"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { IoMenu, IoClose, IoChevronDown } from "react-icons/io5";
import Logo from "./Logo";
import { NAV, ROUTES } from "@/lib/routes";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [sub, setSub] = useState(null); // open mobile/desktop submenu

  // close menus when any link inside them is clicked
  const closeOnLink = (e) => {
    if (e.target.closest("a")) {
      setOpen(false);
      setSub(null);
    }
  };

  // Escape closes any open menu
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && (setOpen(false), setSub(null));
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const isActive = (item) =>
    item.href === "/" ? pathname === "/" : item.children ? item.children.some((c) => pathname.startsWith(c)) : pathname.startsWith(item.href);

  return (
    <header className="sticky top-0 z-50 border-b border-slate-200 bg-white/95 backdrop-blur">
      <div className="bg-green-800 px-4 py-1.5 text-center text-[12px] text-green-50">
        Independent guide · Not a government website<span className="hidden sm:inline"> · We never ask for or store your CNIC</span>
      </div>
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Link href="/" aria-label="MTag Bike Islamabad home">
          <Logo />
        </Link>

        {/* Desktop */}
        <nav aria-label="Main" className="hidden lg:block" onClick={closeOnLink}>
          <ul className="flex items-center gap-1">
            {NAV.map((item) =>
              item.children ? (
                <li
                  key={item.href}
                  className="relative"
                  onMouseEnter={() => setSub(item.href)}
                  onMouseLeave={() => setSub(null)}
                >
                  <button
                    type="button"
                    aria-expanded={sub === item.href}
                    aria-haspopup="true"
                    onClick={() => setSub(sub === item.href ? null : item.href)}
                    className={`flex items-center gap-1 rounded-lg px-3 py-2 font-semibold hover:bg-green-50 ${
                      isActive(item) ? "text-green-700" : "text-slate-800"
                    }`}
                  >
                    {item.label} <IoChevronDown aria-hidden="true" className={`transition ${sub === item.href ? "rotate-180" : ""}`} />
                  </button>
                  {sub === item.href && (
                    <div className="absolute left-0 top-full w-72 pt-2">
                      <ul className="rounded-xl border border-slate-200 bg-white p-2 shadow-xl">
                        {item.children.map((c) => (
                          <li key={c}>
                            <Link
                              href={c}
                              aria-current={pathname === c ? "page" : undefined}
                              className="block rounded-lg px-3 py-2 hover:bg-green-50"
                            >
                              <span className="block font-semibold text-slate-900">{ROUTES[c].label}</span>
                              <span className="block text-xs text-slate-500">{ROUTES[c].blurb}</span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </li>
              ) : (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    aria-current={pathname === item.href ? "page" : undefined}
                    className={`rounded-lg px-3 py-2 font-semibold hover:bg-green-50 ${
                      isActive(item) ? "text-green-700" : "text-slate-800"
                    }`}
                  >
                    {item.label}
                  </Link>
                </li>
              )
            )}
            <li>
              <Link
                href="/e-challan-check"
                className="ml-2 rounded-lg bg-green-700 px-4 py-2 font-bold text-white hover:bg-green-800"
              >
                Check Challan
              </Link>
            </li>
          </ul>
        </nav>

        {/* Mobile toggle */}
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          className="rounded-lg p-2 text-3xl text-green-900 lg:hidden"
        >
          {open ? <IoClose /> : <IoMenu />}
        </button>
      </div>

      {/* Mobile menu */}
      {open && (
        <nav id="mobile-menu" aria-label="Mobile" onClick={closeOnLink} className="max-h-[calc(100dvh-6rem)] overflow-y-auto border-t border-slate-200 bg-white lg:hidden">
          <ul className="px-4 py-3">
            {NAV.map((item) =>
              item.children ? (
                <li key={item.href} className="border-b border-slate-100">
                  <button
                    type="button"
                    aria-expanded={sub === item.href}
                    onClick={() => setSub(sub === item.href ? null : item.href)}
                    className="flex w-full items-center justify-between py-3 text-left text-lg font-semibold text-slate-900"
                  >
                    {item.label}
                    <IoChevronDown aria-hidden="true" className={`transition ${sub === item.href ? "rotate-180" : ""}`} />
                  </button>
                  {sub === item.href && (
                    <ul className="pb-3 pl-3">
                      {item.children.map((c) => (
                        <li key={c}>
                          <Link href={c} className="block py-2 text-green-800">
                            {ROUTES[c].label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ) : (
                <li key={item.href} className="border-b border-slate-100">
                  <Link href={item.href} className="block py-3 text-lg font-semibold text-slate-900">
                    {item.label}
                  </Link>
                </li>
              )
            )}
          </ul>
          <div className="px-4 pb-4">
            <Link
              href="/e-challan-check"
              className="block rounded-xl bg-green-700 py-3 text-center text-lg font-bold text-white"
            >
              Check E-Challan
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}

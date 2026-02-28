"use client";

import { useState } from "react";
import Link from "next/link";
import { IoMenu, IoClose } from "react-icons/io5";
import Image from "next/image";
import { usePathname } from "next/navigation";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [lang, setLang] = useState("EN");
  const pathname = usePathname(); // <-- detect active route

  const toggleLang = () => {
    setLang(lang === "EN" ? "UR" : "EN");
  };

  // ACTIVE LINK CLASS
  const isActive = (href) =>
    pathname === href
      ? "border-b-2 border-yellow-400 pb-1"
      : "hover:border-b-2 hover:border-green-600 pb-1 border-0";

  return (
    <nav className="bg-green-100 text-white sticky top-0 z-50 shadow">
      <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
        {/* LOGO */}
        <Link href="/" className="font-extrabold text-2xl tracking-wide">
          <Image
            src="/mtag.png"
            alt="MTAG Islamabad Logo"
            className="object-contain"
            width={200}
            height={200}
          />
        </Link>

        <div className="hidden md:flex items-start gap-8">
          <ul className="flex flex-wrap gap-x-8 gap-y-3 text-xl font-semibold text-green-800 leading-normal">
            <li className={isActive("/")}>
              <Link href="/">{lang === "EN" ? "Home" : "ہوم"}</Link>
            </li>

            <li className={isActive("/what-is-mtag")}>
              <Link href="/what-is-mtag">
                {lang === "EN" ? "What is M-Tag?" : "ایم ٹیگ کیا ہے؟"}
              </Link>
            </li>

            <li className={isActive("/mtag-requirements")}>
              <Link href="/mtag-requirements">
                {lang === "EN" ? "Requirements" : "ضروریات"}
              </Link>
            </li>

            <li className={isActive("/how-to-apply")}>
              <Link href="/how-to-apply">
                {lang === "EN" ? "How to Apply" : "درخواست کا طریقہ"}
              </Link>
            </li>

            <li className={isActive("/centers")}>
              <Link href="/centers">
                {lang === "EN" ? "Centers" : "سینٹرز"}
              </Link>
            </li>

            <li className={isActive("/deadline-enforcement")}>
              <Link href="/deadline-enforcement">
                {lang === "EN" ? "Deadline" : "ڈیڈ لائن"}
              </Link>
            </li>

            <li className={isActive("/news-updates")}>
              <Link href="/news-updates">
                {lang === "EN" ? "News" : "خبریں"}
              </Link>
            </li>

            <li
              className={isActive(
                "/e-challan-check-online-psca-verification-2026",
              )}
            >
              <Link href="/e-challan-check-online-psca-verification-2026">
                {lang === "EN" ? "Punjab E-Challan" : "پنجاب ای چالان"}
              </Link>
            </li>

            <li className={isActive("/contact")}>
              <Link href="/contact">{lang === "EN" ? "Contact" : "رابطہ"}</Link>
            </li>
          </ul>

          {/* LANGUAGE SWITCHER */}
          <button
            onClick={toggleLang}
            className="bg-white text-green-700 px-3 py-1 rounded font-bold shadow hover:bg-gray-100 transition cursor-pointer"
          >
            {lang === "EN" ? "اردو" : "EN"}
          </button>
        </div>

        {/* MOBILE MENU TOGGLE */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden text-green-900 text-3xl focus:outline-none"
        >
          {open ? <IoClose /> : <IoMenu />}
        </button>
      </div>

      {/* MOBILE MENU */}
      <div
        className={`md:hidden bg-green-800 text-white transition-all duration-300 overflow-hidden ${
          open ? "max-h-[600px] py-4" : "max-h-0"
        }`}
      >
        <ul className="flex flex-col space-y-4 px-6 text-base font-semibold">
          <li className={isActive("/")}>
            <Link href="/" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Home" : "ہوم"}
            </Link>
          </li>

          <li className={isActive("/what-is-mtag")}>
            <Link href="/what-is-mtag" onClick={() => setOpen(false)}>
              {lang === "EN" ? "What is M-Tag?" : "ایم ٹیگ کیا ہے؟"}
            </Link>
          </li>

          <li className={isActive("/mtag-requirements")}>
            <Link href="/mtag-requirements" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Requirements" : "ضروریات"}
            </Link>
          </li>

          <li className={isActive("/how-to-apply")}>
            <Link href="/how-to-apply" onClick={() => setOpen(false)}>
              {lang === "EN" ? "How to Apply" : "درخواست کا طریقہ"}
            </Link>
          </li>

          <li className={isActive("/centers")}>
            <Link href="/centers" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Centers" : "سینٹرز"}
            </Link>
          </li>

          <li className={isActive("/deadline-enforcement")}>
            <Link href="/deadline-enforcement" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Deadline" : "ڈیڈ لائن"}
            </Link>
          </li>

          <li className={isActive("/news-updates")}>
            <Link href="/news-updates" onClick={() => setOpen(false)}>
              {lang === "EN" ? "News" : "خبریں"}
            </Link>
          </li>

          <li
            className={isActive(
              "/e-challan-check-online-psca-verification-2026",
            )}
          >
            <Link
              href="/e-challan-check-online-psca-verification-2026"
              onClick={() => setOpen(false)}
            >
              {lang === "EN" ? "Punjab E-Challan" : "پنجاب ای چالان"}
            </Link>
          </li>

          <li className={isActive("/contact")}>
            <Link href="/contact" onClick={() => setOpen(false)}>
              {lang === "EN" ? "Contact" : "رابطہ"}
            </Link>
          </li>
        </ul>

        {/* MOBILE LANGUAGE SWITCHER */}
        <div className="px-6 mt-4">
          <button
            onClick={toggleLang}
            className="bg-white text-green-700 w-full py-2 rounded font-bold shadow hover:bg-gray-100 transition"
          >
            {lang === "EN" ? "اردو" : "EN"}
          </button>
        </div>
      </div>
    </nav>
  );
}
